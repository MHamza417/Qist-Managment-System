// Local chalane ke liye:  npm install && npm start   (http://localhost:3000)
import http from 'http'; import fs from 'fs'; import path from 'path'; import { fileURLToPath, pathToFileURL } from 'url';
import { ready } from './lib/db.js';
const root = path.dirname(fileURLToPath(import.meta.url));
if (fs.existsSync(path.join(root, '.env')))
  for (const l of fs.readFileSync(path.join(root, '.env'), 'utf8').split(/\r?\n/)) { const m = /^\s*([A-Z_]+)\s*=\s*(.*)\s*$/.exec(l); if (m && !process.env[m[1]]) process.env[m[1]] = m[2].trim(); }
if (process.env.QIST_LOCAL_MODE !== '1')
  process.env.QIST_LOCAL_MODE = process.env.MONGODB_URI ? '0' : '1';
console.log(process.env.QIST_LOCAL_MODE === '1'
  ? 'Storage: local JSON file'
  : 'Storage: MongoDB database ' + (process.env.MONGODB_DB || 'qist_manager'));
if (process.env.QIST_LOCAL_MODE !== '1') {
  await ready();
  console.log('MongoDB connection ready');
}
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.css': 'text/css' };
function resolve(parts, q) {
  let dir = path.join(root, 'api');
  for (let i = 0; i < parts.length; i++) {
    const last = i === parts.length - 1, p = parts[i];
    if (last && fs.existsSync(path.join(dir, p + '.js'))) return path.join(dir, p + '.js');
    if (fs.existsSync(path.join(dir, p)) && fs.statSync(path.join(dir, p)).isDirectory()) { dir = path.join(dir, p); if (last) return path.join(dir, 'index.js'); continue; }
    const names = fs.readdirSync(dir);
    const dyn = (last && names.find(f => /^\[.+\]\.js$/.test(f))) || names.find(f => /^\[.+\]$/.test(f)) || names.find(f => /^\[.+\]\.js$/.test(f));
    if (!dyn) return null;
    q[dyn.replace(/^\[|\](\.js)?$/g, '')] = decodeURIComponent(p);
    const full = path.join(dir, dyn);
    if (last && dyn.endsWith('.js')) return full;
    if (fs.statSync(full).isDirectory()) { dir = full; if (last) return path.join(dir, 'index.js'); } else return null;
  }
  return null;
}
http.createServer(async (req, res) => {
  const u = new URL(req.url, 'http://x');
  res.status = c => { res.statusCode = c; return res; };
  res.json = o => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(o)); };
  if (u.pathname.startsWith('/api/')) {
    req.query = Object.fromEntries(u.searchParams);
    const file = resolve(u.pathname.slice(5).split('/').filter(Boolean), req.query);
    if (!file || !fs.existsSync(file)) return res.status(404).json({ error: 'not found' });
    let raw = ''; for await (const c of req) raw += c;
    try { req.body = raw ? JSON.parse(raw) : {}; } catch { req.body = {}; }
    return (await import(pathToFileURL(file).href)).default(req, res);
  }
  let f = path.join(root, 'public', u.pathname === '/' ? 'index.html' : u.pathname);
  if (!f.startsWith(path.join(root, 'public')) || !fs.existsSync(f)) return res.status(404).end('Not found');
  res.setHeader('Content-Type', types[path.extname(f)] || 'application/octet-stream'); res.end(fs.readFileSync(f));
}).listen(process.env.PORT || 3000, () => console.log('Qist Manager chal raha hai: http://localhost:' + (process.env.PORT || 3000)));
