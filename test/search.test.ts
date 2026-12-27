import { describe, expect, it } from 'vitest';
import { searchIndex } from '../src/lib/search-index.ts';
import { find, near, norm } from '../src/lib/search-core.ts';
const ru = searchIndex('ru'), en = searchIndex('en');
const top = (q: string, lang: 'ru' | 'en' = 'ru') => find(lang === 'ru' ? ru : en, q)[0];
describe('поиск по названиям', () => {
  it('находит объект по русскому и английскому названию в обеих версиях', () => {
    for (const l of ['ru', 'en'] as const) for (const q of ['Врата', 'Gates']) expect(top(q, l)!.p, `${l} ${q}`).toMatch(/\/(gates|guide\/gates)\/$/);
    for (const l of ['ru', 'en'] as const) for (const q of ['Ассасин', 'Assassin']) expect(top(q, l)!.p).toContain('/classes/assassin/');
    for (const l of ['ru', 'en'] as const) for (const q of ['сумка трофеев', 'Loot Bag', 'Сумка охотника']) expect(top(q, l)!.p).toMatch(/hunter-(trophy-)?bag/);
  });
  it('ставит точное название выше совпадений внутри описаний', () => { expect(top('Касака')!.t).toBe('Касака'); expect(top('kasaka', 'en')!.t).toBe('Kasaka'); expect(top('Воин')!.k).toBe('class'); });
  it('понимает публичный ID', () => { expect(top('slrpg:kasaka_fang')!.p).toContain('/items/kasaka-fang/'); expect(top('kasaka_fang')!.p).toContain('/items/kasaka-fang/'); });
  it('прощает одну опечатку и букву ё', () => { expect(top('ассасен')!.p).toContain('assassin'); expect(top('король муравьёв')!.p).toBe(top('король муравьев')!.p); });
  it('возвращает пусто для бессмыслицы и пустой строки', () => { expect(find(ru, 'щщщъъъ')).toEqual([]); expect(find(ru, '  ')).toEqual([]); });
  it('не раскрывает названия сюжетных глав', () => { expect(ru.some((e) => e.id.startsWith('campaign_') && e.k === 'chapter' && e.id !== 'campaign_fronts')).toBe(false); });
  it('в обоих языках одинаковый набор страниц', () => expect(ru.map((e) => e.p.replace('/ru/', '/en/')).sort()).toEqual(en.map((e) => e.p).sort()));
  it('нормализация и сравнение', () => { expect(norm("Kasaka's  Ёж-Й")).toBe('kasaka s еж й'); expect(near('dager', 'dagger')).toBe(true); expect(near('dagger', 'digger')).toBe(true); expect(near('dagger', 'digged')).toBe(false); });
});
