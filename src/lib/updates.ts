import { L } from './release-schema.ts';
import type { Release } from './release-schema.ts';
/** Один файл выпуска = одна запись архива. Черновики в сборку не попадают. */
const files = import.meta.glob<{ default: unknown }>('../data/updates/*.json', { eager: true });
export const updates: (Release & { version: string | null })[] = Object.entries(files).map(([f, m]) => {
  const r = L.safeParse(m.default);
  if (!r.success) throw new Error(`${f}: ${r.error.issues.map((i) => `${i.path.join('.')} ${i.message}`).join('; ')}`);
  return r.data;
}).filter((u) => u.status === 'published').sort((a, b) => (a.publishedAt! < b.publishedAt! ? 1 : a.publishedAt! > b.publishedAt! ? -1 : (b.version ?? '').localeCompare(a.version ?? '', 'en', { numeric: true })));
export const latest = updates.find((u) => u.type === 'release' || u.type === 'hotfix')!;
