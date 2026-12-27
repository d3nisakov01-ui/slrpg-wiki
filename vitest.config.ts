import { getViteConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';
export default getViteConfig({ test: { include: ['test/**/*.test.ts'] }, resolve: { alias: { '~': fileURLToPath(new URL('./src', import.meta.url)) } } } as any);
