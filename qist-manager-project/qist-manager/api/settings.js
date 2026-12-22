import { db, getSetting, setSetting } from '../lib/db.js';
import { hashPw } from '../lib/auth.js';
import { api, body, num } from '../lib/util.js';

export default api({
  GET: async () => ({
    shop: await getSetting('shop', 'Akhtar Sons Mobile Center'),
    grace: Number(await getSetting('grace', '0')),
    reminder_days: Number(await getSetting('reminder_days', '5')),
    user: await getSetting('admin_user', process.env.ADMIN_USER || 'AKhtar5')
  }),
  PUT: async (req) => {
    const b = body(req);
    if (b.shop) await setSetting('shop', String(b.shop).slice(0, 80));
    if (b.grace !== undefined) await setSetting('grace', Math.max(0, num(b.grace, 'Din')));
    if (b.reminder_days !== undefined) await setSetting('reminder_days', Math.min(30, Math.max(0, Math.floor(num(b.reminder_days, 'Reminder days')))));
    if (b.user && b.pass) { await setSetting('admin_user', b.user); await setSetting('admin_pass', hashPw(String(b.pass))); }
    return { ok: true };
  }
});
