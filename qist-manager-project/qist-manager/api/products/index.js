import { db } from '../../lib/db.js';
import { api, body, bad, num } from '../../lib/util.js';

export default api({
  GET: async () => {
    const rows = await db().collection('products').find({}, { projection: { name: 1, color: 1, ram: 1, storage: 1, price: 1, cost: 1, qty: 1 } }).sort({ name: 1 }).toArray();
    return rows.map(r => ({ id: r._id.toString(), name: r.name, color: r.color || '', ram: r.ram || '', storage: r.storage || '', price: r.price, cost: r.cost || 0, qty: r.qty }));
  },
  POST: async (req) => {
    const b = body(req);
    const price = num(b.price, 'Qeemat'), cost = b.cost === '' || b.cost == null ? 0 : num(b.cost, 'Kharid qeemat');
    const qty = b.qty == null ? 0 : Number(b.qty);
    const ram = String(b.ram || '').trim(), storage = String(b.storage || '').trim();
    if (!b.name || !(price > 0) || cost < 0 || !Number.isInteger(qty) || qty < 0)
      throw bad('Naam, qeemat, kharid qeemat aur stock quantity sahi likhein');
    if ((ram && !['2', '3', '4', '6', '8', '12', '16', '18'].includes(ram)) ||
        (storage && !['16', '32', '64', '128', '256', '512', '1TB'].includes(storage)))
      throw bad('RAM ya storage variant sahi select karein');
    const doc = {
      name: String(b.name).trim().slice(0, 100), color: String(b.color || '').trim().slice(0, 60),
      ram, storage,
      price, cost, qty, created_at: new Date()
    };
    const r = await db().collection('products').insertOne(doc);
    return { id: r.insertedId.toString(), ...doc, created_at: undefined };
  }
});
