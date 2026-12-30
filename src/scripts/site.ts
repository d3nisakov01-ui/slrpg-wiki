import { find, type Entry } from '../lib/search-core.ts';

const $ = <T extends Element>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const store = (v: string) => { try { localStorage.setItem('slrpg-lang', v); } catch { /* хранилище закрыто: язык просто не запомнится */ } };

// Язык: запоминаем выбор и сохраняем раздел страницы и фильтры.
for (const a of $$<HTMLAnchorElement>('a[data-lang]')) a.addEventListener('click', () => { store(a.dataset.lang!); a.href = a.href.split(/[?#]/)[0]! + location.search + location.hash; });
const menu = $<HTMLDetailsElement>('.lang');
document.addEventListener('click', (e) => { if (menu?.open && !menu.contains(e.target as Node)) menu.open = false; });
menu?.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.open) { menu.open = false; $<HTMLElement>('summary', menu)!.focus(); } });

// Меню телефона
const drawer = $<HTMLElement>('#drawer'), burger = $<HTMLButtonElement>('.burger');
const toggle = (open: boolean) => { if (!drawer || !burger) return; drawer.hidden = !open; burger.setAttribute('aria-expanded', String(open)); document.body.classList.toggle('locked', open); for (const el of [$('main'), $('.foot'), $('.top')]) (el as HTMLElement | null)?.toggleAttribute('inert', open); (open ? $<HTMLElement>('.drawer-close') : burger)?.focus(); };
burger?.addEventListener('click', () => toggle(true)); $('.drawer-close')?.addEventListener('click', () => toggle(false));
drawer?.addEventListener('keydown', (e) => { if (e.key === 'Escape') toggle(false); });
matchMedia('(min-width: 960px)').addEventListener('change', (e) => { if (e.matches && drawer && !drawer.hidden) toggle(false); });

// Поиск
const phone = matchMedia('(max-width: 767px)');
let index: Promise<Entry[]> | null = null; type Hit = { url: string; title: string; text: string };
let engine: Promise<any> | null = null;
class Search {
  input: HTMLInputElement; panel: HTMLElement; list: HTMLElement; note: HTMLElement; box: HTMLElement; active = -1; run = 0; back: HTMLElement | null = null;
  constructor(box: HTMLElement) {
    this.box = box; this.input = $<HTMLInputElement>('input', box)!; this.panel = $<HTMLElement>('.search-panel', box)!; this.list = $<HTMLElement>('ul', box)!; this.note = $<HTMLElement>('.search-note', box)!;
    const label = () => { this.input.placeholder = phone.matches ? box.dataset.short! : box.dataset.full!; }; label(); phone.addEventListener('change', label);
    this.input.addEventListener('focus', () => { load(box); if (this.input.value.trim()) void this.update(); });
    this.input.addEventListener('input', () => void this.update()); this.input.addEventListener('keydown', (e) => this.key(e));
    box.addEventListener('focusout', (e) => { if (!box.contains(e.relatedTarget as Node)) this.close(); });
    this.panel.addEventListener('mousedown', (e) => e.preventDefault());
  }
  close() { this.panel.hidden = true; this.active = -1; this.input.setAttribute('aria-expanded', 'false'); this.input.removeAttribute('aria-activedescendant'); }
  key(e: KeyboardEvent) {
    const rows = $$<HTMLElement>('li[role=option]', this.list);
    if (e.key === 'Escape') { e.preventDefault(); if (!this.panel.hidden) { this.close(); return; } this.input.value = ''; (this.back ?? document.body).focus?.(); this.input.blur(); this.back?.focus(); this.back = null; return; }
    if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && rows.length && !this.panel.hidden) { e.preventDefault(); this.active = (this.active + (e.key === 'ArrowDown' ? 1 : this.active < 0 ? 0 : -1) + rows.length) % rows.length; this.mark(rows); return; }
    if (e.key === 'Enter' && this.active >= 0 && rows[this.active]) { e.preventDefault(); location.href = $<HTMLAnchorElement>('a', rows[this.active]!)!.href; }
  }
  mark(rows: HTMLElement[]) { rows.forEach((r, i) => r.setAttribute('aria-selected', String(i === this.active))); const r = rows[this.active]; if (r) { this.input.setAttribute('aria-activedescendant', r.id); r.scrollIntoView({ block: 'nearest' }); } }
  async update() {
    const q = this.input.value.trim(), id = ++this.run; if (!q) { this.close(); return; }
    this.panel.hidden = false; this.input.setAttribute('aria-expanded', 'true'); this.active = -1; this.input.removeAttribute('aria-activedescendant');
    if (!this.list.children.length) this.note.textContent = this.box.dataset.tLoading!;
    const names = find(await load(this.box), q, 8); if (id !== this.run) return;
    this.list.replaceChildren(...names.map((e, i) => row(this.input.id, i, e.p, e.t, `${e.c}. ${e.m}`, e.i, e.a !== e.t ? e.a : '')));
    this.note.textContent = names.length ? `${this.box.dataset.tCount}${names.length}` : this.box.dataset.tLoading!;
    const text = await full(this.box, q, 5); if (id !== this.run) return;
    const known = new Set(names.map((e) => e.p.split('#')[0])); const more = text.filter((h) => !known.has(new URL(h.url, location.href).pathname)).slice(0, 5);
    if (more.length) { const sep = document.createElement('li'); sep.className = 'search-sep'; sep.role = 'presentation'; sep.textContent = this.box.dataset.tText!; this.list.append(sep, ...more.map((h, i) => row(this.input.id, names.length + i, h.url, h.title, h.text, null, ''))); }
    const total = names.length + more.length; this.note.textContent = total ? `${this.box.dataset.tCount}${total}` : this.box.dataset.tEmpty!;
  }
}
function row(prefix: string, i: number, href: string, title: string, meta: string, icon: string | null, other: string) {
  const li = document.createElement('li'); li.role = 'option'; li.id = `${prefix}-o${i}`; li.setAttribute('aria-selected', 'false');
  const a = document.createElement('a'); a.className = 'hit'; a.href = href; a.tabIndex = -1;
  const pic = document.createElement(icon ? 'img' : 'span'); if (icon) { (pic as HTMLImageElement).src = `${base}/${icon}`; (pic as HTMLImageElement).alt = ''; if (!/\/(monster|figurine)\//.test(icon)) pic.className = 'pix'; }
  const mid = document.createElement('span'), b = document.createElement('b'), s = document.createElement('small'), o = document.createElement('i'); b.textContent = title; s.textContent = meta; o.textContent = other; mid.append(b, s); a.append(pic, mid, o); li.append(a); return li;
}
let base = '';
function load(box: HTMLElement): Promise<Entry[]> { base = box.dataset.index!.replace(/\/search-\w+\.json$/, ''); return (index ??= fetch(box.dataset.index!).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); }).catch(() => { index = null; return []; })); }
async function full(box: HTMLElement, q: string, n: number): Promise<Hit[]> {
  if (q.length < 3) return [];
  try {
    engine ??= import(/* @vite-ignore */ box.dataset.pagefind!).then(async (m) => { await m.options({ baseUrl: `${base}/`, excerptLength: 16 }); await m.init(); return m; });
    const res = await (await engine).search(q);
    return (await Promise.all(res.results.slice(0, n).map((r: any) => r.data()))).map((d: any) => ({ url: d.url, title: d.meta.title, text: new DOMParser().parseFromString(d.excerpt, 'text/html').body.textContent ?? '' }));
  } catch { engine = null; return []; }
}
const searches = $$<HTMLElement>('[data-search]').map((b) => new Search(b));
document.addEventListener('keydown', (e) => {
  if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
  const el = e.target as HTMLElement; if (el.closest?.('input, textarea, select, [contenteditable]')) return;
  const s = searches.find((x) => x.input.offsetParent !== null); if (!s) return;
  e.preventDefault(); s.back = document.activeElement as HTMLElement; s.input.focus(); s.input.select();
});
const page = $<HTMLElement>('#search-page');
if (page) {
  const q = new URLSearchParams(location.search).get('q')?.trim() ?? '', s = searches.find((x) => page.contains(x.box))!, out = $<HTMLElement>('.search-results', page)!; s.input.value = q;
  if (q) void (async () => {
    const names = find(await load(s.box), q, 40), text = await full(s.box, q, 20), known = new Set(names.map((e) => e.p.split('#')[0]));
    const rows = [...names.map((e, i) => row('res', i, e.p, e.t, `${e.c}. ${e.m}`, e.i, e.a !== e.t ? e.a : '')), ...text.filter((h) => !known.has(new URL(h.url, location.href).pathname)).map((h, i) => row('txt', i, h.url, h.title, h.text, null, ''))];
    for (const r of rows) { r.removeAttribute('role'); r.removeAttribute('aria-selected'); $('a', r)!.removeAttribute('tabindex'); }
    out.replaceChildren(...rows); if (!rows.length) out.textContent = s.box.dataset.tEmpty!;
  })();
}

// Фильтры каталогов: состояние живёт в адресе страницы.
for (const form of $$<HTMLFormElement>('[data-filters]')) {
  const list = document.getElementById(form.dataset.filters!)!, rows = [...list.children] as HTMLElement[], count = document.getElementById(`${form.dataset.filters}-count`)!;
  const RANKS = 'edcbas', RAR = ['common', 'uncommon', 'rare', 'epic', 'legendary']; const start = new Map(rows.map((r, i) => [r, i]));
  const field = (n: string) => form.elements.namedItem(n) as HTMLInputElement | HTMLSelectElement | null; const fields = $$<HTMLInputElement | HTMLSelectElement>('input, select', form);
  const read = () => { const p = new URLSearchParams(location.search); for (const f of fields) { const v = p.get(f.name) ?? ''; f.value = v; if (f instanceof HTMLSelectElement && f.selectedIndex < 0) f.selectedIndex = 0; } };
  const apply = (push = true) => {
    const p = new URLSearchParams(), words = (field('name')?.value ?? '').toLowerCase().replaceAll('ё', 'е').split(/\s+/).filter(Boolean); let n = 0;
    for (const f of fields) if (f.value && !(f instanceof HTMLSelectElement && f.name === 'sort' && f.selectedIndex === 0)) p.set(f.name, f.value);
    for (const r of rows) { const ok = words.every((w) => r.dataset.name!.replaceAll('ё', 'е').includes(w)) && fields.every((f) => f.name === 'name' || f.name === 'sort' || !f.value || (r.dataset[f.name] ?? '').split(' ').includes(f.value)); r.hidden = !ok; if (ok) n++; }
    const sort = field('sort')?.value; const key = (r: HTMLElement) => sort === 'rank' ? RANKS.indexOf(r.dataset.rank ?? '?') : sort === 'rarity' ? (RAR.indexOf(r.dataset.rarity!) + 10) % 10 : sort === 'level' ? Number(r.dataset.level) : 0;
    if (field('sort')) list.append(...[...rows].sort((a, b) => key(a) - key(b) || start.get(a)! - start.get(b)!));
    count.textContent = n ? form.dataset.tCount!.replace('{n}', String(n)).replace('{all}', String(rows.length)) : form.dataset.tNone!;
    if (push) history.replaceState(null, '', location.pathname + (p.size ? `?${p}` : '') + location.hash);
  };
  form.addEventListener('input', () => apply()); form.addEventListener('submit', (e) => e.preventDefault()); form.addEventListener('reset', () => setTimeout(apply));
  for (const a of $$<HTMLAnchorElement>('[data-quick]')) a.addEventListener('click', (e) => { e.preventDefault(); field(a.dataset.quick!)!.value = a.dataset.value!; apply(); });
  addEventListener('popstate', () => { read(); apply(false); }); read(); apply(false);
}

// Уровни навыка
for (const box of $$<HTMLElement>('[data-levels]')) {
  box.hidden = false; const rows = $$<HTMLElement>('[data-level-boxes] > *'); const show = (v: string) => rows.forEach((r) => { r.hidden = r.dataset.level !== v; });
  box.addEventListener('change', (e) => show((e.target as HTMLInputElement).value)); show($<HTMLInputElement>('input:checked', box)!.value);
}
// Шаблон сообщения
const tpl = document.getElementById('template'), from = new URLSearchParams(location.search).get('page');
if (tpl && from && /^[a-z0-9/-]{1,90}$/.test(from)) tpl.textContent += `\n${tpl.dataset.pageLabel}${from}`;
// Бот получает только вид формы и публичный код страницы
const botLink = $<HTMLAnchorElement>('[data-bot]'); if (botLink && from && /^[a-z]+(\/[a-z0-9-]+)?$/.test(from) && from.length < 50) botLink.href = `${botLink.dataset.bot}__${from.replace('/', '__')}`;
for (const b of $$<HTMLButtonElement>('[data-copy]')) { b.hidden = false; b.addEventListener('click', async () => { const s = $('span', b)!, old = s.textContent; try { await navigator.clipboard.writeText(tpl!.textContent!); } catch { const r = document.createRange(); r.selectNodeContents(tpl!); getSelection()?.removeAllRanges(); getSelection()?.addRange(r); return; } s.textContent = b.dataset.done!; setTimeout(() => { s.textContent = old; }, 2000); }); }
// Ссылка на строку внутри спойлера открывает его.
const reveal = () => { const el = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1))); const d = el && el.closest('details'); if (d) d.open = true; }; reveal(); addEventListener('hashchange', reveal);
// 404 показывается на языке адреса.
const nf = $('[data-404]'); if (nf && /\/ru\//.test(location.pathname)) { const ru = $('[lang=ru]', nf); if (ru) nf.prepend(ru); }
