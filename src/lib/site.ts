import community from '../../config/community.json';
import type { Lang } from './i18n.ts';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Страница вики: url('ru', 'items/loot-bag') → /<base>/ru/items/loot-bag/ */
export const url = (lang: Lang, path = '') => { const [p, hash] = path.split('#'); return `${base}/${lang}/${p ? p.replace(/\/$/, '') + '/' : ''}${hash ? '#' + hash : ''}`; };
export const asset = (path: string) => `${base}/${path}`;
export const root = `${base}/`;

/** Наружу выходят только проверенные https-адреса известных площадок. Пустой адрес = кнопка скрыта. */
const ALLOWED: Record<string, RegExp> = {
  curseForge: /^https:\/\/www\.curseforge\.com\//, discordInvite: /^https:\/\/(discord\.gg|discord\.com\/invite)\//, telegramChannel: /^https:\/\/t\.me\//, telegramBot: /^https:\/\/t\.me\//, youtube: /^https:\/\/(www\.)?youtube\.com\//,
};
const checked = (key: keyof typeof community): string | null => {
  const v = community[key] as string | null;
  if (!v) return null;
  if (!ALLOWED[key]!.test(v)) throw new Error(`config/community.json: недопустимый адрес ${key}: ${v}`);
  return v;
};
export const links = { curseForge: checked('curseForge')!, discord: checked('discordInvite'), telegram: checked('telegramChannel'), telegramBot: checked('telegramBot'), youtube: checked('youtube') };
export const projectName = community.projectName;
/** Только для сверки с макетом: показывает пункты Discord и Telegram до подключения площадок. */
export const previewLinks = import.meta.env.SLRPG_PREVIEW_LINKS === '1' || process.env.SLRPG_PREVIEW_LINKS === '1';
