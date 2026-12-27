import { createHash } from 'node:crypto';
const sorted = (v: unknown): unknown => (Array.isArray(v) ? v.map(sorted) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => (a < b ? -1 : 1)).map(([k, x]) => [k, sorted(x)])) : v);
/** Отпечаток содержания выпуска. По нему slrpg-tools убеждается, что на сайте именно проверенная версия текста. */
export const releaseHash = (r: unknown) => createHash('sha256').update(JSON.stringify(sorted(r))).digest('hex').slice(0, 16);
