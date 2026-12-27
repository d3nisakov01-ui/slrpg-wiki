// Обложка новости 1200 × 630: номер версии складывается из готовых цифр. Её показывают Discord, Telegram и превью ссылок.
import type { APIRoute } from 'astro';
import { join } from 'node:path';
import sharp from 'sharp';
import { updates } from '~/lib/updates';
const dir = join(process.cwd(), 'src/assets/cover'), PAD = 30;
export const getStaticPaths = () => updates.map((u) => ({ params: { id: u.id }, props: { version: u.version } }));
export const GET: APIRoute = async ({ props }) => {
  const version = props.version as string | null; let x = 64 - PAD; const digits = [];
  for (const c of version ?? '') { const input = join(dir, `d${c === '.' ? 'dot' : c}.png`), { width } = await sharp(input).metadata(); digits.push({ input, left: x, top: 262 }); x += width! - PAD * 2; }
  const jpg = await sharp(join(dir, version ? 'release.jpg' : 'devlog.jpg')).composite(digits).jpeg({ quality: 84, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpg), { headers: { 'content-type': 'image/jpeg' } });
};
