// После сборки: полнотекстовый индекс Pagefind, sitemap.xml и robots.txt.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import * as pagefind from 'pagefind';
import { BASE, DIST, ORIGIN, rel, walk } from './lib.ts';

const { index, errors } = await pagefind.createIndex({ writePlayground: false } as any);
if (!index) throw new Error(errors.join('; '));
const added = await index.addDirectory({ path: DIST });
if (added.errors.length) throw new Error(added.errors.join('; '));
await index.writeFiles({ outputPath: path.join(DIST, 'pagefind') });
await pagefind.close();

const pages = [...walk(DIST)].filter((p) => p.endsWith('index.html')).map((p) => ({ url: rel(p).replace(/index\.html$/, ''), html: readFileSync(p, 'utf8') })).filter((p) => /^(ru|en)\//.test(p.url) && !/<meta name="robots" content="noindex/.test(p.html)).map((p) => p.url).sort();
const set = new Set(pages); const abs = (u: string) => `${ORIGIN}${BASE}/${u}`;
const xml = pages.map((u) => { const tail = u.slice(3); const alt = ['ru', 'en'].filter((l) => set.has(`${l}/${tail}`)).map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${abs(`${l}/${tail}`)}"/>`).join(''); return `<url><loc>${abs(u)}</loc>${alt}</url>`; }).join('\n');
writeFileSync(path.join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${xml}\n</urlset>\n`);
writeFileSync(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${ORIGIN}${BASE}/sitemap.xml\n`);
console.log(`Поиск: ${added.page_count} страниц. Карта сайта: ${pages.length} адресов. Адрес сборки: ${ORIGIN}${BASE}/`);
