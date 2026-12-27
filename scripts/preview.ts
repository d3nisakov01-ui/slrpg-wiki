// Локальный просмотр готовой сборки ровно под базовым путём GitHub Pages. Только 127.0.0.1.
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import path from 'node:path';
import { createBrotliCompress, createGzip } from 'node:zlib';
import { BASE, DIST } from './lib.ts';
const TYPE: Record<string, string> = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.avif': 'image/avif', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.wasm': 'application/wasm' };
const port = Number(process.env.PORT ?? 4321);
if (!existsSync(DIST)) { console.error('Нет папки dist. Сначала выполните npm run build.'); process.exit(1); }
const server = createServer((req, res) => {
  const url = new URL(req.url ?? '/', 'http://x'); let p = decodeURIComponent(url.pathname);
  if (p === '/' || p === BASE) { res.writeHead(302, { location: `${BASE}/` }).end(); return; }
  let file = p.startsWith(`${BASE}/`) ? path.join(DIST, p.slice(BASE.length)) : ''; let code = 200;
  if (file && !path.resolve(file).startsWith(path.resolve(DIST))) file = '';
  if (file && existsSync(file) && statSync(file).isDirectory()) { if (!p.endsWith('/')) { res.writeHead(301, { location: `${p}/${url.search}` }).end(); return; } file = path.join(file, 'index.html'); }
  if (!file || !existsSync(file)) { file = path.join(DIST, '404.html'); code = 404; }
  const ext = path.extname(file), type = TYPE[ext] ?? 'application/octet-stream'; const enc = /text|json|javascript|svg|xml/.test(type) ? (/\bbr\b/.test(String(req.headers['accept-encoding'])) ? 'br' : /gzip/.test(String(req.headers['accept-encoding'])) ? 'gzip' : '') : '';
  res.writeHead(code, { 'content-type': type, 'cache-control': 'max-age=600', vary: 'accept-encoding', ...(enc ? { 'content-encoding': enc } : { 'content-length': statSync(file).size }) });
  const s = createReadStream(file); if (enc) s.pipe(enc === 'br' ? createBrotliCompress({ params: { 1: 5 } as any }) : createGzip()).pipe(res); else s.pipe(res);
});
server.on('error', (e: NodeJS.ErrnoException) => { console.error(e.code === 'EADDRINUSE' ? `Порт ${port} занят. Задайте другой: $env:PORT = 4400` : e.message); process.exit(1); });
server.listen(port, '127.0.0.1', () => console.log(`Открыто: http://127.0.0.1:${port}${BASE}/`));
