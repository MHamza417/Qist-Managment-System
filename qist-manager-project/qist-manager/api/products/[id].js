import { db, mongoId } from '../../lib/db.js';
import { api, body, bad, num } from '../../lib/util.js';

export default api({
  PUT: async (req) => {
    const id = req.query.id, b = body(req);
    if (b.addQty !== undefined) {
      const n = Number(b.addQty);
      if (!Number.isInteger(n) || !(n > 0)) throw bad('Pieces sahi likhein');
      const oid = mongoId(id);
      if (!oid) throw bad('Mobile nahi mila');
      await db().collection('products').updateOne({ _id: oid }, { $inc: { qty: n } });
    } else {
      const price = num(b.price, 'Qeemat'), cost = b.cost === '' || b.cost == null ? 0 : num(b.cost, 'Kharid qeemat');
      if (!b.name || !(price > 0) || cost < 0) throw bad('Naam, qeemat aur kharid qeemat sahi likhein');
      const ram = String(b.ram || '').trim(), storage = String(b.storage || '').trim();
      if ((ram && !['2', '3', '4', '6', '8', '12', '16', '18'].includes(ram)) ||
          (storage && !['16', '32', '64', '128', '256', '512', '1TB'].includes(storage)))
        throw bad('RAM ya storage variant sahi select karein');
      const oid = mongoId(id);
      if (!oid) throw bad('Mobile nahi mila');
      await db().collection('products').updateOne({ _id: oid }, { $set: {
        name: String(b.name).trim().slice(0, 100), color: String(b.color || '').trim().slice(0, 60),
        ram, storage,
        price, cost
      } });
    }
    return { ok: true };
  },
  DELETE: async (req) => { const oid = mongoId(req.query.id); if (!oid) return { ok: false }; await db().collection('products').deleteOne({ _id: oid }); return { ok: true }; }
});
