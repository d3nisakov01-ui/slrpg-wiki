import { z } from 'astro/zod';
const text = z.strictObject({ title: z.string().min(3), summary: z.string().min(3), added: z.array(z.string()), changed: z.array(z.string()), fixed: z.array(z.string()), knownIssues: z.array(z.string()), upgradeNotes: z.array(z.string()) });
/** Формат templates/release.example.json. Тот же файл использует slrpg-tools при выпуске.
 * Без curseForgeFileUrl страница честно пишет, что файла на CurseForge ещё нет. Рассылка новостей (slrpg-tools) ссылку требует. */
export const L = z.strictObject({
  schemaVersion: z.literal(1), id: z.string().regex(/^[a-z0-9][a-z0-9.-]{1,60}$/), status: z.enum(['draft', 'published']), type: z.enum(['release', 'hotfix', 'devlog', 'maintenance']),
  version: z.string().regex(/^\d+\.\d+\.\d+$/).nullable(), publishedAt: z.iso.datetime().nullable(), minecraft: z.string(), loader: z.string(), loaderVersion: z.string().nullable(),
  curseForgeFileUrl: z.string().regex(/^https:\/\/www\.curseforge\.com\/minecraft\/mc-mods\/solo-leveling-rpg\/files\/\d+$/).nullable(), cover: z.string().regex(/^[a-z0-9/_-]+\.(webp|png|jpg|avif)$/).nullable(), relatedWikiIds: z.array(z.string()),
  translations: z.strictObject({ ru: text, en: text }),
}).superRefine((r, c) => {
  if (r.status === 'published' && !r.publishedAt) c.addIssue({ code: 'custom', message: 'у опубликованной записи нет publishedAt' });
  if ((r.type === 'release' || r.type === 'hotfix') && r.status === 'published' && !r.version) c.addIssue({ code: 'custom', message: 'для выпуска нужна version' });
});
export type Release = z.infer<typeof L>;
