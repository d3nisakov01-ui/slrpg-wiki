import type { AstroComponentFactory } from 'astro/runtime/server/index.js';
import type { L10n, Lang } from './i18n.ts';

type Front = { title: string; description: string; order?: number; related?: string[]; synonyms?: string[]; verified: string; sourceOnly?: boolean };
type Mod = { frontmatter: Front; Content: AstroComponentFactory; getHeadings: () => { depth: number; slug: string; text: string }[] };
/** Авторские статьи: src/content/articles/<раздел>/<страница>.<ru|en>.md. Экспорт данных эти файлы не трогает. */
const files = import.meta.glob<Mod>('../content/articles/**/*.md', { eager: true });
const found = new Map<string, Partial<Record<Lang, Mod>>>();
for (const [file, mod] of Object.entries(files)) {
  const m = /articles\/([a-z-]+)\/([a-z0-9-]+)\.(ru|en)\.md$/.exec(file);
  if (!m) throw new Error(`Имя статьи должно быть вида раздел/страница.ru.md: ${file}`);
  const key = `${m[1]}/${m[2]}`; found.set(key, { ...found.get(key), [m[3] as Lang]: mod });
}
export type Article = { section: string; path: string; title: L10n; description: L10n; order: number; related: string[]; synonyms: string[]; verified: string; sourceOnly: boolean; mod: Record<Lang, Mod> };
export const articles: Article[] = [...found].map(([path, mod]) => {
  if (!mod.ru || !mod.en) throw new Error(`Статье ${path} не хватает версии ${mod.ru ? 'en' : 'ru'}`);
  const [ru, en] = [mod.ru.frontmatter, mod.en.frontmatter];
  return { section: path.split('/')[0]!, path, title: { ru: ru.title, en: en.title }, description: { ru: ru.description, en: en.description }, order: ru.order ?? 100, related: ru.related ?? [], synonyms: [...(ru.synonyms ?? []), ...(en.synonyms ?? [])], verified: ru.verified, sourceOnly: !!ru.sourceOnly, mod: { ru: mod.ru, en: mod.en } };
}).sort((a, b) => a.order - b.order || a.path.localeCompare(b.path));

/** Заметки к игровым объектам: src/content/notes/<вид>/<id>.<ru|en>.md */
const noteFiles = import.meta.glob<Mod>('../content/notes/**/*.md', { eager: true });
export const noteFor = (kind: string, id: string, lang: Lang): Mod | undefined => noteFiles[`../content/notes/${kind}/${id}.${lang}.md`];
export const noteIds = Object.keys(noteFiles).map((f) => /notes\/([a-z]+)\/(.+)\.(ru|en)\.md$/.exec(f)).filter((m) => m !== null).map((m) => ({ kind: m[1]!, id: m[2]!, lang: m[3]! }));
