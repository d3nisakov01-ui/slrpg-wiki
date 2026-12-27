import synonyms from '../data/editorial/synonyms.json';
import * as d from './data.ts';
import { chapterMeta, gateMeta, itemMeta, monsterMeta, resolve, skillMeta } from './entity.ts';
import { articles } from './articles.ts';
import type { L10n, Lang } from './i18n.ts';
import { pick } from './i18n.ts';
import { NAV } from './nav.ts';
import { url } from './site.ts';
import type { Entry } from './search-core.ts';

const SYN = synonyms as Record<string, string[]>;
for (const k of Object.keys(SYN)) if (!resolve(k)) throw new Error(`synonyms.json: нет страницы ${k}`);
export function searchIndex(lang: Lang): Entry[] {
  const t = pick(lang), o: Lang = lang === 'ru' ? 'en' : 'ru'; const out: Entry[] = [];
  const add = (key: string, k: string, id: string, names: L10n, c: string, path: string, icon: string | null, m: string, extra: string[] = []) => out.push({ t: names[lang], a: names[o], c, k, p: url(lang, path), i: icon, m, s: [...(SYN[key] ?? []), ...extra], id });
  const seen = new Set<string>();
  for (const g of NAV) for (const i of g.items) {
    if (seen.has(i.path) || i.path.startsWith('classes/')) continue; seen.add(i.path);
    const a = articles.find((x) => x.path === i.path); const guide = i.path.startsWith('guide/') ? `guide/${i.path.slice(6).replaceAll('-', '_')}` : null;
    add(guide && SYN[guide] ? guide : `page/${i.path}`, 'page', i.path, i.label, t('Раздел', 'Section'), i.path, null, a ? a.description[lang] : g.label[lang], a?.synonyms);
  }
  for (const c of d.classes) add(`class/${c.id}`, 'class', c.id, c.names, t('Класс', 'Class'), d.pathOf(c), null, c.desc[lang].slice(0, 90));
  for (const p of d.professions) add(`profession/${p.id}`, 'profession', p.id, p.names, t('Профессия', 'Profession'), d.pathOf(p), null, p.desc[lang].slice(0, 90));
  for (const s of d.skills) add(`skill/${s.id}`, 'skill', s.id, s.names, t('Навык', 'Skill'), d.pathOf(s), s.icon, skillMeta(lang, s));
  for (const g of d.gates) add(`gate/${g.id}`, 'gate', g.id, g.names, t('Врата', 'Gate'), d.pathOf(g), d.monsterById(g.boss.monster)?.icon ?? null, `${gateMeta(lang, g)}. ${g.boss.name[lang]}`);
  for (const m of d.monsters) add(`monster/${m.id}`, m.kind, m.id, m.names, m.kind === 'boss' ? t('Босс', 'Boss') : t('Монстр', 'Monster'), d.pathOf(m), m.icon, monsterMeta(lang, m));
  for (const i of d.items) add(`item/${i.id}`, 'item', i.id, i.names, t('Предмет', 'Item'), d.pathOf(i), i.icon, itemMeta(lang, i));
  for (const x of d.talents) add(`talents/${x.id}`, 'talents', `talents ${x.id}`, { ru: `Таланты: ${x.names.ru}`, en: `Talents: ${x.names.en}` }, t('Таланты', 'Talents'), d.pathOf(x), null, x.branches.map((b) => b.names[lang]).join(', '));
  for (const c of d.chapters) if (!c.spoiler) add(`chapter/${c.id}`, 'chapter', c.id, c.names, t('Задания', 'Quests'), d.pathOf(c), null, chapterMeta(lang, c));
  for (const l of d.landmarks) add(`landmark/${l.id}`, 'chapter', l.id, l.names, t('Место', 'Place'), d.pathOf(l), null, t('Достопримечательность', 'Landmark'));
  for (const x of d.titles) add(`title/${x.id}`, 'title', x.id, x.names, t('Титул', 'Title'), `progress/titles#${x.id}`, null, x.bonus[lang]);
  return out;
}
