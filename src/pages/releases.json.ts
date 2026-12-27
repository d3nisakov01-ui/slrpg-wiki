// Публичный список выпусков. По нему боты узнают последнее обновление, а выпуск проверяет, что сайт уже опубликован.
import { releaseHash } from '~/lib/release-hash';
import { latest, updates } from '~/lib/updates';
export const GET = () => { const text = (x: { title: string; summary: string }) => ({ title: x.title, summary: x.summary }); return new Response(JSON.stringify({ schemaVersion: 1, latest: latest.id, releases: updates.map((u) => ({ id: u.id, type: u.type, version: u.version, publishedAt: u.publishedAt, hash: releaseHash(u), file: u.curseForgeFileUrl, ru: text(u.translations.ru), en: text(u.translations.en) })) })); };
