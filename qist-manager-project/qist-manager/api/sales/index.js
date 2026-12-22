import { db, mongoId, getSetting, setSetting } from '../../lib/db.js';
import { api, body, bad, num, HttpError } from '../../lib/util.js';

let dueDateMigration;

function migrateActivePlansToFourth() {
  if (!dueDateMigration) {
    dueDateMigration = (async () => {
      if (await getSetting('installment_due_day', '') === '4') return;
      const sales = db().collection('sales');
      const rows = await sales.find({}).toArray();
      for (const sale of rows) {
        let changed = false;
        const installments = (sale.installments || []).map(item => {
          if (item.paid_date || !/^\d{4}-\d{2}-\d{2}$/.test(item.due || '')) return item;
          const due = item.due.slice(0, 8) + '04';
          if (due === item.due) return item;
          changed = true;
          return { ...item, due };
        });
        if (changed) await sales.updateOne({ _id: sale._id }, { $set: { installments } });
      }
      await setSetting('grace', '0');
      await setSetting('installment_due_day', '4');
    })().catch(error => {
      dueDateMigration = null;
      throw error;
    });
  }
  return dueDateMigration;
}

function daysAgo(date, days) {
  const d = new Date(date + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() - days);
  return d.toISOString().slice(0, 10);
}

export default api({
  GET: async (req) => {
    await migrateActivePlansToFourth();
    const grace = Number(await getSetting('grace', '0'));
    const today = /^\d{4}-\d{2}-\d{2}$/.test(req.query.date || '')
      ? req.query.date
      : new Date().toISOString().slice(0, 10);
    const rows = await db().collection('sales').find({}).sort({ created_at: -1 }).toArray();
    return rows.map(s => {
      const installments = s.installments || [];
      const paid = installments.filter(i => i.paid_date).reduce((sum, i) => sum + Number(i.paid_amount || 0), 0);
      const paidToday = installments.filter(i => i.paid_date === today).reduce((sum, i) => sum + Number(i.paid_amount || 0), 0);
      const np = installments.filter(i => i.paid_date).length;
      const unpaid = installments.filter(i => !i.paid_date);
      const nl = unpaid.filter(i => i.due < daysAgo(today, grace)).length;
      const nextDue = unpaid.map(i => i.due).sort()[0] || null;
      return {
        id: s._id.toString(), serial: s.serial, name: s.name, phone: s.phone, cnic: s.cnic || '',
        product_name: s.product_name, product_variant: s.product_variant || '', imei: s.imei || '', total: s.total, advance: s.advance, months: s.months, monthly: s.monthly,
        sale_date: s.sale_date, cash_price: s.cash_price ?? null, product_cost: s.product_cost ?? null,
        profit: s.profit ?? null, verification_status: s.verification_status || 'pending_review',
        paid_sum: paid, paid_today: paidToday, np, n: installments.length, nl, next_due: nextDue,
        schedule: installments.map(i => ({
          no: i.no, due: i.due, amt: i.amt, paid_date: i.paid_date || null, paid_amount: i.paid_amount || null
        }))
      };
    });
  },
  POST: async (req) => {
    const b = body(req);
    const total = Math.round(num(b.total, 'Total qeemat') * 100) / 100;
    const adv = Math.round(num(b.advance || 0, 'Advance') * 100) / 100;
    const months = Number(b.months);
    const phone = String(b.phone || '').trim();
    const cnic = String(b.cnic || '').trim();
    const guarantors = Array.isArray(b.guarantors) ? b.guarantors : [];
    if (!String(b.name || '').trim() || !phone || !cnic || !String(b.address || '').trim() ||
        !(total > 0) || !Number.isInteger(months) || !(months > 0 && months <= 60) || adv < 0 || adv >= total)
      throw bad('Naam, phone, qeemat aur mahine sahi likhein');
    if (cnic.replace(/\D/g, '').length !== 13) throw bad('Customer CNIC must contain 13 digits');
    if (phone.replace(/\D/g, '').length < 10) throw bad('Customer phone number is incomplete');
    if (guarantors.length !== 2 || guarantors.some(g => !g ||
      !String(g.name || '').trim() || !String(g.phone || '').trim() ||
      String(g.phone || '').replace(/\D/g, '').length < 10 ||
      String(g.cnic || '').replace(/\D/g, '').length !== 13 || !String(g.relation || '').trim()
    )) throw bad('Complete both guarantors names, phone numbers, CNICs, and relationships');

    const requiredImages = [
      ['Customer photo', b.photo],
      ['Customer CNIC front', b.customer_cnic_front],
      ['Customer CNIC back', b.customer_cnic_back],
      ['Guarantor 1 CNIC front', guarantors[0]?.cnic_front],
      ['Guarantor 1 CNIC back', guarantors[0]?.cnic_back],
      ['Guarantor 2 CNIC front', guarantors[1]?.cnic_front],
      ['Guarantor 2 CNIC back', guarantors[1]?.cnic_back]
    ];
    for (const [label, image] of requiredImages) {
      if (typeof image !== 'string' || !/^data:image\/(?:jpeg|png|webp);base64,/.test(image) || image.length > 1_500_000)
        throw bad(label + ' is required and must be an image under 1.5 MB');
    }
    if (requiredImages.reduce((size, [, image]) => size + image.length, 0) > 3_800_000)
      throw bad('Combined verification images are too large; choose smaller files');

    const date = /^\d{4}-\d{2}-\d{2}$/.test(b.date || '') ? b.date : new Date().toISOString().slice(0, 10);
    const parsedDate = new Date(date + 'T00:00:00Z');
    if (Number.isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== date)
      throw bad('Sale date sahi likhein');
    const requestedSerial = String(b.serial || '').trim();
    if (requestedSerial && !/^[A-Za-z0-9][A-Za-z0-9_-]{0,29}$/.test(requestedSerial))
      throw bad('Customer ID mein sirf letters, numbers, hyphen aur underscore use karein (maximum 30 characters)');
    if (requestedSerial && await db().collection('sales').findOne({ serial: requestedSerial }))
      throw new HttpError(409, 'Ye Customer ID pehle se use ho rahi hai');
    const remainingCents = Math.round((total - adv) * 100);
    const monthlyCents = Math.floor(remainingCents / months);
    const monthly = monthlyCents / 100;
    const [saleYear, saleMonth] = date.split('-').map(Number);
    const oid = mongoId(b.product_id);
    if (!oid) throw bad('Mobile sahi chunein');
    const product = await db().collection('products').findOneAndUpdate(
      { _id: oid, qty: { $gt: 0 } },
      { $inc: { qty: -1 } },
      { returnDocument: 'after' }
    );
    if (!product) throw bad('Is mobile ka stock khatam hai');
    let serial = requestedSerial;
    if (!serial) {
      const counter = await db().collection('counters').findOneAndUpdate(
        { key: 'sale_serial' },
        { $inc: { value: 1 } },
        { upsert: true, returnDocument: 'after' }
      );
      serial = 'Q-' + String(counter.value).padStart(4, '0');
    }
    const installments = [];
    for (let k = 1; k <= months; k++) {
      installments.push({
        no: k,
        due: new Date(Date.UTC(saleYear, saleMonth - 1 + k, 4)).toISOString().slice(0, 10),
        amt: k < months ? monthly : (remainingCents - monthlyCents * (months - 1)) / 100,
        paid_date: k === 1 && b.first_installment_paid === true ? date : null,
        paid_amount: k === 1 && b.first_installment_paid === true ? monthly : null
      });
    }
    const recordedCost = Number(product.cost);
    const hasProductCost = Number.isFinite(recordedCost) && recordedCost > 0;
    const productCost = hasProductCost ? recordedCost : null;
    const storedGuarantors = guarantors.map(g => ({
      name: String(g.name).trim().slice(0, 100),
      cnic: String(g.cnic).trim().slice(0, 25),
      phone: String(g.phone).trim().slice(0, 30),
      relation: String(g.relation).trim().slice(0, 60),
      cnic_front: g.cnic_front,
      cnic_back: g.cnic_back
    }));
    const doc = {
      serial, name: String(b.name).trim().slice(0, 100), phone, cnic,
      address: String(b.address).trim().slice(0, 300),
      imei: String(b.imei || '').trim().slice(0, 40), product_id: oid.toString(),
      product_name: product.name, product_variant: [product.ram && product.ram + 'GB RAM', product.storage && (product.storage === '1TB' ? '1TB' : product.storage + 'GB')].filter(Boolean).join(' / '),
      cash_price: Number(product.price), product_cost: productCost,
      profit: hasProductCost ? Math.round((total - productCost) * 100) / 100 : null, total, advance: adv, months, monthly, sale_date: date,
      photo: b.photo, customer_cnic_front: b.customer_cnic_front, customer_cnic_back: b.customer_cnic_back,
      cnic_img: b.customer_cnic_front, guarantors: storedGuarantors,
      verification_status: 'pending_review',
      installments, created_at: new Date()
    };
    let r;
    try {
      r = await db().collection('sales').insertOne(doc);
    } catch (error) {
      if (requestedSerial && error.code === 11000) {
        await db().collection('products').updateOne({ _id: oid }, { $inc: { qty: 1 } });
        throw new HttpError(409, 'Ye Customer ID pehle se use ho rahi hai');
      }
      throw error;
    }
    return { id: r.insertedId.toString(), serial };
  }
});
