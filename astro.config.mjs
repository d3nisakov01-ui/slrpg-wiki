import { readFileSync } from 'node:fs';
import { satteri } from '@astrojs/markdown-satteri';
import { defineConfig } from 'astro/config';

// Адрес сайта: из GitHub Actions (SITE_ORIGIN, BASE_PATH) либо из config/community.json.
const community = JSON.parse(readFileSync(new URL('./config/community.json', import.meta.url), 'utf8'));
const base = (process.env.BASE_PATH ?? community.basePath ?? '/slrpg-wiki').replace(/\/$/, '') || '/';

/** Ссылки в статьях пишутся как путь к соседней странице: [Касака](../bestiary/kasaka). Здесь они получают базовый путь и язык. */
const wikiLinks = {
  name: 'wiki-links',
  link(node, ctx) {
    if (/^([a-z]+:|#|\/)/i.test(node.url) || !ctx.fileURL) return;
    const m = /content\/(?:articles|notes)\/([^/]+)\/[^/]+\.(ru|en)\.md$/.exec(decodeURIComponent(ctx.fileURL.pathname));
    if (!m) return;
    const u = new URL(node.url, `http://x/${m[1]}/page`);
    ctx.setProperty(node, 'url', `${base === '/' ? '' : base}/${m[2]}${u.pathname.replace(/\/?$/, '/')}${u.search}${u.hash}`);
  },
};

export default defineConfig({
  site: process.env.SITE_ORIGIN || community.siteOrigin || 'http://127.0.0.1:4321',
  base,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'never' },
  image: { responsiveStyles: false },
  markdown: { processor: satteri({ mdastPlugins: [wikiLinks] }) },
  devToolbar: { enabled: false },
  vite: { build: { sourcemap: false } },
});
