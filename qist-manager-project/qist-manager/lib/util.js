import { getUser } from './auth.js';
import { ready } from './db.js';
export class HttpError extends Error { constructor(status, msg) { super(msg); this.status = status; } }
export const bad = msg => new HttpError(400, msg);
// methods: { GET: fn, POST: fn }  -> fn(req,res) returns JSON data
export const api = (methods, opt = {}) => async (req, res) => {
  try {
    const f = methods[req.method];
    if (!f) return res.status(405).json({ error: 'Method not allowed' });
    if (!opt.open && !getUser(req)) return res.status(401).json({ error: 'Login zaroori hai' });
    await ready();
    const out = await f(req, res);
    if (out !== undefined && !res.writableEnded) res.status(200).json(out);
  } catch (e) {
    console.error(e);
    res.status(e.status || 500).json({ error: e.status ? e.message : 'Server error: ' + e.message });
  }
};
export const body = req => (typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body) || {};
export const num = (v, name) => { const n = Number(v); if (!Number.isFinite(n)) throw bad(name + ' sahi likhein'); return n; };
export function addMonths(s, m) {
  const [y, mo, d] = s.split('-').map(Number);
  const dt = new Date(Date.UTC(y, mo - 1 + m, 1));
  const last = new Date(Date.UTC(dt.getUTCFullYear(), dt.getUTCMonth() + 1, 0)).getUTCDate();
  dt.setUTCDate(Math.min(d, last));
  return dt.toISOString().slice(0, 10);
}
