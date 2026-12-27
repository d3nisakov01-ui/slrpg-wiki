/** Поиск по названиям. Чистые функции без DOM: их проверяют тесты. */
export type Entry = { t: string; a: string; c: string; k: string; p: string; i: string | null; m: string; s: string[]; id: string };
export const norm = (s: string) => s.toLowerCase().replaceAll('ё', 'е').normalize('NFKD').replace(/(?![\u0306])\p{M}/gu, '').normalize('NFC').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
/** Одна опечатка: замена, пропуск, лишняя буква или перестановка соседних. */
export function near(a: string, b: string): boolean {
  if (a === b) return true; if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  const ra = a.slice(i), rb = b.slice(i);
  return ra.slice(1) === rb.slice(1) || ra.slice(1) === rb || ra === rb.slice(1) || (ra[0] === rb[1] && ra[1] === rb[0] && ra.slice(2) === rb.slice(2));
}
const WEIGHT: Record<string, number> = { page: 9, class: 8, gate: 6, boss: 6, profession: 5, monster: 4, skill: 3, talents: 3, chapter: 2, item: 2, title: 1 };
export function score(e: Entry, q: string): number {
  const t = norm(e.t), a = norm(e.a), syn = e.s.map(norm), id = norm(e.id); let v = 0;
  if (t === q) v = 1000; else if (a === q) v = 950; else if (syn.includes(q)) v = 900; else if (id === q || `slrpg ${id}` === q) v = 880;
  else if (t.startsWith(q)) v = 700; else if (a.startsWith(q)) v = 650; else if (syn.some((s) => s.startsWith(q))) v = 600;
  else if (` ${t}`.includes(` ${q}`)) v = 550; else if (` ${a}`.includes(` ${q}`)) v = 520;
  else {
    const words = q.split(' '), hay = `${t} ${a} ${syn.join(' ')} ${id} ${norm(e.m)} ${norm(e.c)}`.split(' ');
    if (words.every((w) => hay.some((h) => h.startsWith(w)))) v = 400;
    else if (q.length >= 3 && (t.includes(q) || a.includes(q))) v = 300;
    else if (words.every((w) => hay.some((h) => h.startsWith(w) || (w.length >= 4 && near(w, h))))) v = 200;
  }
  return v ? v + (WEIGHT[e.k] ?? 0) - Math.min(t.length, 60) / 100 : 0;
}
export function find(entries: Entry[], query: string, limit = 8): Entry[] {
  const q = norm(query); if (!q) return [];
  return entries.map((e) => [score(e, q), e] as const).filter(([v]) => v > 0).sort((x, y) => y[0] - x[0] || x[1].t.localeCompare(y[1].t)).slice(0, limit).map(([, e]) => e);
}
