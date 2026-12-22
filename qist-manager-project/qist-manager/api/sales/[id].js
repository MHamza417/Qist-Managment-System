import { db, mongoId } from '../../lib/db.js';
import { api, body, bad, HttpError } from '../../lib/util.js';
import { getUser } from '../../lib/auth.js';

export default api({
  GET: async (req) => {
    const oid = mongoId(req.query.id);
    if (!oid) throw new HttpError(404, 'Record nahi mila');
    const s = await db().collection('sales').findOne({ _id: oid });
    if (!s) throw new HttpError(404, 'Record nahi mila');
    return { ...s, id: s._id.toString(), sched: s.installments || [] };
  },
  PATCH: async (req) => {
    const oid = mongoId(req.query.id);
    if (!oid) throw new HttpError(404, 'Record nahi mila');
    const sale = await db().collection('sales').findOne({ _id: oid });
    if (!sale) throw new HttpError(404, 'Record nahi mila');
    const b = body(req);
    if (b.action === 'edit_customer') {
      const serial = String(b.serial || '').trim();
      const name = String(b.name || '').trim();
      const phone = String(b.phone || '').trim();
      const cnic = String(b.cnic || '').trim();
      const address = String(b.address || '').trim();
      const guarantors = Array.isArray(b.guarantors) ? b.guarantors : [];
      if (!/^[A-Za-z0-9][A-Za-z0-9_-]{0,29}$/.test(serial))
        throw bad('Customer ID mein sirf letters, numbers, hyphen aur underscore use karein (maximum 30 characters)');
      const existing = await db().collection('sales').findOne({ serial });
      if (existing && String(existing._id) !== String(oid))
        throw new HttpError(409, 'Ye Customer ID pehle se use ho rahi hai');
      if (!name || !phone || !cnic || !address)
        throw bad('Customer ka naam, phone, CNIC aur address mukammal likhein');
      if (cnic.replace(/\D/g, '').length !== 13) throw bad('Customer CNIC must contain 13 digits');
      if (phone.replace(/\D/g, '').length < 10) throw bad('Customer phone number is incomplete');
      if (guarantors.length !== 2 || guarantors.some(g => !g ||
        !String(g.name || '').trim() || !String(g.phone || '').trim() ||
        String(g.phone || '').replace(/\D/g, '').length < 10 ||
        String(g.cnic || '').replace(/\D/g, '').length !== 13 || !String(g.relation || '').trim()
      )) throw bad('Complete both guarantors names, phone numbers, CNICs, and relationships');

      const oldGuarantors = sale.guarantors || [];
      const customerPhoto = b.photo === undefined ? sale.photo : b.photo;
      const customerFront = b.customer_cnic_front === undefined
        ? sale.customer_cnic_front || sale.cnic_img
        : b.customer_cnic_front;
      const customerBack = b.customer_cnic_back === undefined ? sale.customer_cnic_back : b.customer_cnic_back;
      const savedGuarantors = guarantors.map((g, index) => ({
        name: String(g.name).trim().slice(0, 100),
        cnic: String(g.cnic).trim().slice(0, 25),
        phone: String(g.phone).trim().slice(0, 30),
        relation: String(g.relation).trim().slice(0, 60),
        cnic_front: g.cnic_front === undefined ? oldGuarantors[index]?.cnic_front : g.cnic_front,
        cnic_back: g.cnic_back === undefined ? oldGuarantors[index]?.cnic_back : g.cnic_back
      }));
      const requiredImages = [
        ['Customer photo', customerPhoto],
        ['Customer CNIC front', customerFront],
        ['Customer CNIC back', customerBack],
        ['Guarantor 1 CNIC front', savedGuarantors[0].cnic_front],
        ['Guarantor 1 CNIC back', savedGuarantors[0].cnic_back],
        ['Guarantor 2 CNIC front', savedGuarantors[1].cnic_front],
        ['Guarantor 2 CNIC back', savedGuarantors[1].cnic_back]
      ];
      for (const [label, image] of requiredImages) {
        if (typeof image !== 'string' || !/^data:image\/(?:jpeg|png|webp);base64,/.test(image) || image.length > 1_500_000)
          throw bad(label + ' is required and must be an image under 1.5 MB');
      }
      if (requiredImages.reduce((size, [, image]) => size + image.length, 0) > 3_800_000)
        throw bad('Combined verification images are too large; choose smaller files');

      try {
        await db().collection('sales').updateOne({ _id: oid }, { $set: {
          serial, name: name.slice(0, 100), phone: phone.slice(0, 30), cnic: cnic.slice(0, 25),
          address: address.slice(0, 300), photo: customerPhoto, customer_cnic_front: customerFront,
          customer_cnic_back: customerBack, cnic_img: customerFront, guarantors: savedGuarantors,
          verification_status: 'pending_review', verified_at: null, verified_by: null
        } });
      } catch (error) {
        if (error.code === 11000) throw new HttpError(409, 'Ye Customer ID pehle se use ho rahi hai');
        throw error;
      }
      return { ok: true, serial };
    }
    if (b.verification_status !== 'verified') throw bad('Verification status sahi nahin hai');
    const guarantors = sale.guarantors || [];
    if (!sale.photo || !sale.customer_cnic_front || !sale.customer_cnic_back ||
        guarantors.length !== 2 || guarantors.some(g => !g.cnic_front || !g.cnic_back))
      throw bad('Customer and both guarantors ke complete documents pehle upload karein');
    await db().collection('sales').updateOne({ _id: oid }, {
      $set: { verification_status: 'verified', verified_at: new Date(), verified_by: getUser(req) }
    });
    return { ok: true };
  },
  DELETE: async (req) => {
    const oid = mongoId(req.query.id);
    if (!oid) return { ok: false };
    const sale = await db().collection('sales').findOne({ _id: oid });
    if (!sale) return { ok: false };
    if (sale.product_id) {
      const productId = mongoId(sale.product_id);
      if (productId) await db().collection('products').updateOne({ _id: productId }, { $inc: { qty: 1 } });
    }
    await db().collection('sales').deleteOne({ _id: oid });
    return { ok: true };
  }
});
