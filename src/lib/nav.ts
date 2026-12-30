import type { L10n } from './i18n.ts';
import { classes, handbook, professions } from './data.ts';
import { articles } from './articles.ts';

export type NavItem = { path: string; label: L10n };
export type NavGroup = { id: string; label: L10n; note: L10n; items: NavItem[] };
const l = (ru: string, en: string): L10n => ({ ru, en });
/** Темы официального справочника мода и разделы, к которым они относятся. */
export const GUIDE_GROUP: Record<string, string> = { basics: 'start', progression: 'start', combat: 'combat', weapons: 'combat', talents: 'combat', gates: 'gates', dungeons: 'gates', conditions: 'gates', cities: 'progress', training: 'combat', ores: 'gates', monsters: 'bestiary', world: 'progress', gear: 'items', equipment: 'items', forge: 'items', tools: 'items', storage: 'progress', economy: 'progress', army_guilds: 'progress', structures: 'progress', daily: 'progress', quest_book: 'progress' };
export const guidePath = (id: string) => `guide/${id.replaceAll('_', '-')}`;
const guides = (group: string): NavItem[] => handbook.filter((h) => GUIDE_GROUP[h.id] === group).map((h) => ({ path: guidePath(h.id), label: h.names }));
const written = (group: string): NavItem[] => articles.filter((a) => a.section === group).map((a) => ({ path: a.path, label: a.title }));

export const NAV: NavGroup[] = [
  { id: 'start', label: l('Начало игры', 'Getting started'), note: l('Установка, управление, первое пробуждение и первые врата', 'Installation, controls, your first awakening and first gate'), items: [...written('start'), ...guides('start'), { path: 'start/controls', label: l('Управление', 'Controls') }] },
  { id: 'classes', label: l('Классы', 'Classes'), note: l('Шесть классов охотника, их оружие, навыки и профессии', 'Six hunter classes with weapons, skills and professions'), items: [{ path: 'classes', label: l('Все классы', 'All classes') }, ...classes.map((c) => ({ path: `classes/${c.slug}`, label: c.names })), { path: 'professions', label: l('Профессии', 'Professions') }, ...written('classes')] },
  { id: 'combat', label: l('Навыки и бой', 'Skills and combat'), note: l('178 навыков с числами по уровням, руны, таланты, уклонения и хват оружия', '178 skills with numbers per level, runes, talents, dodging and weapon grips'), items: [{ path: 'skills', label: l('Каталог навыков', 'Skill catalogue') }, { path: 'talents', label: l('Деревья талантов', 'Talent trees') }, ...guides('combat'), ...written('combat')] },
  { id: 'gates', label: l('Врата и подземелья', 'Gates and dungeons'), note: l('Ранги, монстры, боссы, время и награды каждых врат', 'Ranks, monsters, bosses, time limits and rewards of every gate'), items: [{ path: 'gates', label: l('Все врата', 'All gates') }, ...written('gates'), ...guides('gates')] },
  { id: 'bestiary', label: l('Боссы и бестиарий', 'Bosses and bestiary'), note: l('Фазы, предупреждения об ударах, места обитания и добыча', 'Phases, attack warnings, locations and drops'), items: [{ path: 'bosses', label: l('Боссы', 'Bosses') }, { path: 'bestiary', label: l('Весь бестиарий', 'Full bestiary') }, ...guides('bestiary'), ...written('bestiary')] },
  { id: 'items', label: l('Предметы', 'Items'), note: l('Оружие, броня, алхимия, фигурки боссов, рецепты и способы получения', 'Weapons, armor, alchemy, boss figurines, recipes and where to get them'), items: [{ path: 'items', label: l('Каталог предметов', 'Item catalogue') }, { path: 'items/boss-figurines', label: l('Фигурки боссов', 'Boss figurines') }, ...guides('items'), ...written('items')] },
  { id: 'progress', label: l('Прогресс', 'Progress'), note: l('Ранги, задания, Башня, тени, гильдии, экономика и постройки', 'Ranks, quests, the Tower, shadows, guilds, economy and structures'), items: [{ path: 'progress/ranks', label: l('Ранги охотника', 'Hunter ranks') }, { path: 'quests', label: l('Задания', 'Quests') }, { path: 'progress/tower', label: l('Башня', 'The Tower') }, { path: 'progress/titles', label: l('Титулы', 'Titles') }, { path: 'landmarks', label: l('Достопримечательности', 'Landmarks') }, ...written('progress'), ...guides('progress')] },
  { id: 'help', label: l('Помощь', 'Help'), note: l('Частые вопросы, известные ошибки, сообщения разработчику', 'FAQ, known issues and ways to reach the developer'), items: [{ path: 'help', label: l('Центр помощи', 'Help centre') }, ...written('help'), { path: 'help/known-issues', label: l('Известные ошибки', 'Known issues') }, { path: 'help/report', label: l('Сообщить об ошибке', 'Report a bug') }, { path: 'help/suggest', label: l('Предложить идею', 'Suggest an idea') }, { path: 'help/server-settings', label: l('Настройки сервера', 'Server settings') }, { path: 'help/privacy', label: l('Данные и материалы', 'Privacy and assets') }] },
];
export const professionCount = professions.length;
