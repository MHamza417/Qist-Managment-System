import { db, ready, getSetting } from '../lib/db.js';
import { makeToken, getUser, cookie, checkPw } from '../lib/auth.js';
import { api, body, HttpError } from '../lib/util.js';

export default api({
  GET: (req) => ({ ok: !!getUser(req) }),
  POST: async (req, res) => {
    const { user, pass } = body(req);
    const su = await getSetting('admin_user', null), sp = await getSetting('admin_pass', null);
    let ok;
    if (su && sp) ok = user === su && checkPw(String(pass || ''), sp);
    else ok = user === (process.env.ADMIN_USER || 'AKhtar5') && pass === (process.env.ADMIN_PASS || 'AK5');
    if (!ok) { await new Promise(r => setTimeout(r, 500)); throw new HttpError(401, 'Username ya password ghalat hai'); }
    res.setHeader('Set-Cookie', cookie(req, makeToken(user), 30 * 86400));
    return { ok: true };
  },
  DELETE: (req, res) => { res.setHeader('Set-Cookie', cookie(req, '', 0)); return { ok: true }; }
}, { open: true });
