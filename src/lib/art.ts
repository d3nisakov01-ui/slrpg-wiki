import type { ImageMetadata } from 'astro';
import type { L10n } from './i18n.ts';
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/art/*.webp', { eager: true });
const art = (name: string): ImageMetadata | undefined => files[`../assets/art/${name}.webp`]?.default;
/** Шапки главных страниц разделов. У классов вместо шапки портреты. */
const HERO: Record<string, string> = { 'start/first-steps': 'start', 'start/install': 'start', skills: 'skills', gates: 'gates', bosses: 'bosses', bestiary: 'bosses', items: 'items', 'progress/ranks': 'progress', 'progress/tower': 'progress', help: 'help', updates: 'updates' };
export const heroFor = (path: string) => (HERO[path] ? art(`section-${HERO[path]}`) : undefined);
/** Плитка раздела на странице «Все разделы». */
export const tileFor = (group: string) => (group === 'classes' ? art('concept-party') : art(`section-${{ combat: 'skills', bestiary: 'bosses' }[group] ?? group}`));
export const classArt = (slug: string) => art(`class-${slug}`)!; export const classIcon = (slug: string) => art(`icon-${slug}`)!; export const iconFor = (name: string) => art(`icon-${name}`)!;
export const professionArt = (slug: string) => art(`prof-${slug}`)!; export const lostArt = art('error-404')!; export const updateArt = (id: string) => art(`update-${id}`);
/** Рисунки внутри статей. Это не снимки игры, поэтому рядом всегда стоит подпись. */
const CONCEPT: Record<string, [string, L10n]> = {
  'gates/first-gate': ['concept-gate', { ru: 'Фиолетовые врата среди каменных башен на лесной поляне', en: 'A violet gate between stone towers in a forest clearing' }], 'start/multiplayer': ['concept-party', { ru: 'Четыре охотника стоят перед вратами', en: 'Four hunters standing before a gate' }],
  'guide/cities': ['concept-city', { ru: 'Площадь города охотников с фонтаном и лавками', en: 'A hunter city square with a fountain and stalls' }], 'guide/dungeons': ['concept-dungeon', { ru: 'Зал подземелья с гоблинами вокруг сундука', en: 'A dungeon hall with goblins around a chest' }],
};
export const conceptFor = (path: string) => { const c = CONCEPT[path], src = c && art(c[0]); return src ? { src, alt: c[1] } : undefined; };
