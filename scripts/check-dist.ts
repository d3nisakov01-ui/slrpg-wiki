// Проверка готовой сборки: ссылки, якоря, картинки, метаданные, размер, утечки.
import { existsSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { BASE, DIST, rel, size, walk } from './lib.ts';
const problems = new Map<string, number>(); const bad = (m: string) => problems.set(m, (problems.get(m) ?? 0) + 1);
const files = [...walk(DIST)], html = files.filter((f) => f.endsWith('.html')); const ids = new Map<string, Set<string>>(); const text = new Map<string, string>();
for (const f of html) { const t = readFileSync(f, 'utf8'); text.set(rel(f), t); ids.set(rel(f), new Set([...t.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]!))); }
const outside = new Set<string>(); let links = 0; const checked = new Map<string, string | null>();
const target = (p: string): string | null => { if (checked.has(p)) return checked.get(p)!; let r: string | null = p.replace(/^\//, ''); const abs = path.join(DIST, decodeURIComponent(r)); if (!existsSync(abs)) r = null; else if (statSync(abs).isDirectory()) r = p.endsWith('/') && existsSync(path.join(abs, 'index.html')) ? `${r}index.html` : null; checked.set(p, r); return r; };
for (const [page, t] of text) {
  const url = new URL(`http://x${BASE}/${page.replace(/index\.html$/, '')}`);
  const refs = [...t.matchAll(/\s(?:href|src)="([^"]+)"/g)].map((m) => m[1]!.replaceAll('&amp;', '&')).concat([...t.matchAll(/\ssrcset="([^"]+)"/g)].flatMap((m) => m[1]!.split(',').map((x) => x.trim().split(' ')[0]!)));
  for (const r of refs) {
    links++; const u = new URL(r, url); if (u.host !== 'x') { outside.add(u.origin + (/curseforge/.test(u.host) ? '' : u.pathname)); continue; }
    if (!u.pathname.startsWith(`${BASE}/`)) { bad(`ссылка мимо базового пути: ${r}`); continue; }
    const to = target(u.pathname.slice(BASE.length)); if (!to) { bad(`битая ссылка ${u.pathname}`); continue; }
    if (u.hash.length > 1 && to.endsWith('.html') && !ids.get(to)?.has(decodeURIComponent(u.hash.slice(1)))) bad(`нет якоря ${u.pathname}${u.hash}`);
  }
  if (!/^(ru|en)\//.test(page)) continue;
  if (!/<title>[^<]{3,}<\/title>/.test(t)) bad(`${page}: нет title`); if (!/<meta name="description" content="[^"]{10,}"/.test(t)) bad(`${page}: короткое описание`);
  if ((t.match(/<h1[\s>]/g) ?? []).length !== 1) bad(`${page}: заголовков h1 не один`); if (!t.includes(`<html lang="${page.slice(0, 2)}"`)) bad(`${page}: неверный lang`);
  const noindex = /name="robots" content="noindex/.test(t); if (!noindex && (!/rel="canonical"/.test(t) || (t.match(/hreflang="(ru|en|x-default)" href="http/g) ?? []).length < 3)) bad(`${page}: нет canonical или hreflang`);
  const twin = `${page.startsWith('ru') ? 'en' : 'ru'}${page.slice(2)}`; if (!text.has(twin)) bad(`${page}: нет страницы на втором языке`);
  if (/\bundefined\b|\[object Object\]|\bNaN\b|%\d?\$?s\b|(?:item|skill|gui|entity)\.slrpg\./.test(t.replace(/<script[\s\S]*?<\/script>/g, ''))) bad(`${page}: служебный текст на странице`);
}
const SECRET: [string, RegExp][] = [['токен Discord', /[MNO][A-Za-z\d_-]{23,}\.[\w-]{6}\.[\w-]{27,}/], ['токен Telegram', /\b\d{8,10}:AA[\w-]{33}\b/], ['ключ GitHub', /\bgh[pousr]_[A-Za-z0-9]{36}/], ['путь на компьютере', /[A-Z]:[\\/]Users[\\/]|\/home\/\w+\/|\/c\/Users\//], ['переменная с секретом', /DISCORD_TOKEN|TELEGRAM_BOT_TOKEN/], ['вебхук Discord', /discord(?:app)?\.com\/api\/webhooks/]];
for (const f of files.filter((x) => /\.(html|js|css|json|xml|txt|svg)$/.test(x))) { const t = text.get(rel(f)) ?? readFileSync(f, 'utf8'); for (const [n, r] of SECRET) if (r.test(t)) bad(`${rel(f)}: ${n}`); }
for (const f of files) if (/\.(map|env|db|sqlite|log|psd|blend)$/.test(f) || /purple-gate/.test(f)) bad(`лишний файл в сборке: ${rel(f)}`);
const total = files.reduce((n, f) => n + size(f), 0); if (total > 900e6) bad('сборка больше 900 МБ: предел GitHub Pages 1 ГБ'); for (const f of files) if (size(f) > 50e6) bad(`слишком большой файл ${rel(f)}`);
for (const [m, n] of [...problems].slice(0, 60)) console.error(`Ошибка: ${m}${n > 1 ? ` (страниц: ${n})` : ''}`);
console.log(`Страниц: ${html.length}, ссылок: ${links}, файлов: ${files.length}, размер: ${(total / 1e6).toFixed(1)} МБ. Ошибок: ${problems.size}.`); console.log(`Внешние адреса: ${[...outside].filter((o) => !o.startsWith('http://127.0.0.1')).sort().join(', ')}`);
process.exit(problems.size ? 1 : 0);
