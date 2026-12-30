import type { L10n, Lang } from './i18n.ts';
import { ARCHETYPE, CATEGORY, CHAPTER_CATEGORY, GATE_TYPE, num, pick, RANK, RUNE, SKILL_TYPE, SLOT } from './i18n.ts';
import * as d from './data.ts';
import { articles } from './articles.ts';
import { guidePath, NAV } from './nav.ts';

/** Публичный ID вида «monster/kasaka» → страница. Ими пользуются обновления и статьи. */
export function resolve(ref: string): { path: string; label: L10n; icon: string | null } | null {
  const i = ref.indexOf('/'), kind = ref.slice(0, i), id = ref.slice(i + 1);
  const e = kind === 'item' ? d.itemById(id) : kind === 'monster' || kind === 'boss' ? d.monsterById(id) : kind === 'gate' ? d.gateById(id) : kind === 'skill' ? d.skillById(id) : kind === 'class' ? d.classById(id) : kind === 'profession' ? d.professionById(id) : kind === 'chapter' ? d.chapterById(id) : kind === 'landmark' ? d.landmarkById(id) : kind === 'talents' ? d.talents.find((x) => x.id === id) : undefined;
  if (e) return { path: d.pathOf(e), label: e.names, icon: e.icon };
  if (kind === 'guide') { const h = d.handbookById(id); if (h) return { path: guidePath(h.id), label: h.names, icon: null }; }
  if (kind === 'page') { const a = articles.find((x) => x.path === id); if (a) return { path: a.path, label: a.title, icon: null }; const n = NAV.flatMap((g) => g.items).find((x) => x.path === id); if (n) return { path: n.path, label: n.label, icon: null }; }
  return null;
}
export const relatedOf = (lang: Lang, refs: string[]) => refs.map((r) => { const x = resolve(r); if (!x) throw new Error(`Неизвестная ссылка на страницу вики: ${r}`); return { path: x.path, label: x.label[lang] }; });

const cut = (s: string, n = 180) => (s.length > n ? s.slice(0, n).replace(/\s+\S*$/, '') + '…' : s);
export const rankText = (lang: Lang, r?: string) => (r ? pick(lang)(`ранг ${RANK[r]}`, `rank ${RANK[r]}`) : '');
export const itemMeta = (lang: Lang, i: d.Item) => [i.equipSlot && i.category !== 'offhand' ? SLOT[i.equipSlot]![lang] : CATEGORY[i.category]![lang], rankText(lang, i.rank), i.classId ? d.classById(i.classId)!.names[lang] : ''].filter(Boolean).join(', ');
export const ownerName = (lang: Lang, s: d.Skill) => (s.owner === 'class' ? d.classById(s.ownerId)?.names[lang] : s.owner === 'profession' ? d.professionById(s.ownerId)?.names[lang] : pick(lang)('Система', 'System')) ?? '';
export const skillMeta = (lang: Lang, s: d.Skill) => [ownerName(lang, s), SKILL_TYPE[s.type]![lang], s.rune ? (s.rune.starter ? pick(lang)('первый навык класса', 'the first skill of the class') : pick(lang)(`${RUNE[s.rune.rarity]!.ru.toLowerCase()} руна`, `${RUNE[s.rune.rarity]!.en.toLowerCase()} rune`)) : s.unlockLevel > 0 ? pick(lang)(`с ${s.unlockLevel} уровня`, `from level ${s.unlockLevel}`) : ''].filter(Boolean).join(', ');
export const gateMeta = (lang: Lang, g: d.Gate) => `${rankText(lang, g.rank)}, ${GATE_TYPE[g.type]![lang].toLowerCase()}, ${pick(lang)('уровни', 'levels')} ${g.levels.min}–${g.levels.max}`.replace(/^./, (c) => c.toUpperCase());
export const monsterMeta = (lang: Lang, m: d.Monster) => [m.kind === 'boss' ? pick(lang)('Босс', 'Boss') : pick(lang)('Монстр', 'Monster'), ARCHETYPE[m.archetype]?.[lang] ?? ''].filter(Boolean).join(', ');
/** Минимальный ранг врат, где встречается монстр. */
export const monsterRanks = (m: d.Monster) => [...new Set(m.gates.map((g) => d.gateById(g.gate)?.rank).filter((r): r is string => !!r))].sort((a, b) => d.RANK_ORDER.indexOf(a) - d.RANK_ORDER.indexOf(b));
export const chapterMeta = (lang: Lang, c: d.Chapter) => `${CHAPTER_CATEGORY[c.category]![lang]}, ${num(lang, c.quests.length)} ${pick(lang)('зад.', 'quests')}`;
/** Главы с раскрытием сюжета в списках называются только номером акта. */
export const itemDescription = (lang: Lang, i: d.Item) => cut(`${i.names[lang]}: ${itemMeta(lang, i)}. ${i.desc?.[lang] ?? pick(lang)('Характеристики, способы получения и применение.', 'Stats, sources and uses.')}`);
export { cut };
