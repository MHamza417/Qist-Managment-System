import { db, mongoId } from '../../../lib/db.js';
import { api, body, bad, num, HttpError } from '../../../lib/util.js';

export default api({
  POST: async (req) => {
    const { no, amount, date, undo } = body(req);
    const oid = mongoId(req.query.id);
    if (!oid) throw new HttpError(404, 'Qist nahi mili');
    const n = Number(no);
    if (!Number.isInteger(n) || n < 1) throw bad('Qist number sahi likhein');
    let filter, update, arrayFilter;
    if (undo) {
      filter = { no: n, paid_date: { $ne: null } };
      update = { $set: { 'installments.$[i].paid_date': null, 'installments.$[i].paid_amount': null } };
      arrayFilter = { 'i.no': n, 'i.paid_date': { $ne: null } };
    } else {
      const paid = num(amount, 'Raqam');
      if (!(paid > 0)) throw bad('Raqam sahi likhein');
      const sale = await db().collection('sales').findOne({ _id: oid }, { projection: { installments: 1 } });
      if (!sale) throw new HttpError(404, 'Qist nahi mili');
      const installment = (sale.installments || []).find(item => item.no === n);
      if (!installment) throw new HttpError(404, 'Qist nahi mili');
      if (installment.paid_date) throw new HttpError(409, 'Qist pehle hi wasool ho chuki hai');
      if (paid !== Number(installment.amt)) throw bad('Wasooli ki raqam muqarrara qist ke barabar honi chahiye');
      const d = /^\d{4}-\d{2}-\d{2}$/.test(date || '') ? date : new Date().toISOString().slice(0, 10);
      filter = { no: n, paid_date: null, amt: paid };
      update = { $set: { 'installments.$[i].paid_date': d, 'installments.$[i].paid_amount': paid } };
      arrayFilter = { 'i.no': n, 'i.paid_date': null, 'i.amt': paid };
    }
    const r = await db().collection('sales').updateOne(
      { _id: oid, installments: { $elemMatch: filter } },
      update,
      { arrayFilters: [arrayFilter] }
    );
    if (!r.matchedCount) throw new HttpError(409, 'Qist ki halat badal chuki hai. Record dobara kholein.');
    return { ok: true };
  }
});
