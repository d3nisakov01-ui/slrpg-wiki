import { readdirSync, readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
export const ROOT = fileURLToPath(new URL('..', import.meta.url));
export const DIST = path.join(ROOT, 'dist');
export const community = JSON.parse(readFileSync(path.join(ROOT, 'config/community.json'), 'utf8')) as Record<string, string | null> & { locales: string[] };
export const BASE = (process.env.BASE_PATH ?? community.basePath ?? '/slrpg-wiki').replace(/\/$/, '');
export const ORIGIN = process.env.SITE_ORIGIN || community.siteOrigin || 'http://127.0.0.1:4321';
export function* walk(dir: string): Generator<string> { for (const e of readdirSync(dir, { withFileTypes: true })) { const p = path.join(dir, e.name); if (e.isDirectory()) yield* walk(p); else yield p; } }
export const rel = (p: string) => path.relative(DIST, p).split(path.sep).join('/');
export const size = (p: string) => statSync(p).size;
