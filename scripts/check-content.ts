// Проверка содержания до сборки: снимок данных, статьи, заметки, обновления, ссылки сообщества.
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { community, ROOT, walk } from './lib.ts';
const problems: string[] = [], warn: string[] = []; const json = (f: string) => JSON.parse(readFileSync(path.join(ROOT, f), 'utf8'));
const S = 'src/data/snapshot/'; const meta = json(`${S}meta.json`);
const FILES = { item: 'items', skill: 'skills', monster: 'monsters', gate: 'gates', class: 'classes', profession: 'professions', chapter: 'chapters', landmark: 'landmarks', talents: 'talents' } as const;
const ids = new Map<string, Set<string>>(); let count = 0;
for (const [kind, f] of Object.entries(FILES)) {
  const rows = json(`${S}${f}.json`) as any[]; ids.set(kind, new Set(rows.map((r) => r.id))); const slugs = new Set<string>();
  for (const r of rows) {
    count++; if (slugs.has(r.slug)) problems.push(`${f}: повтор адреса ${r.slug}`); slugs.add(r.slug);
    if (!/^[a-z0-9-]+$/.test(r.slug)) problems.push(`${f}: недопустимый адрес ${r.slug}`);
    for (const l of ['ru', 'en']) if (!r.names[l]) problems.push(`${f}/${r.id}: нет названия ${l}`);
    for (const p of [r.icon, r.image]) if (p && !existsSync(path.join(ROOT, 'public', p))) problems.push(`${f}/${r.id}: нет файла ${p}`);
  }
}
ids.set('guide', new Set((json(`${S}handbook.json`) as any[]).map((h) => h.id)));
const articles = [...walk(path.join(ROOT, 'src/content/articles'))].map((p) => path.relative(path.join(ROOT, 'src/content/articles'), p).split(path.sep).join('/'));
ids.set('page', new Set([...articles.map((a) => a.replace(/\.(ru|en)\.md$/, '')), ...[...readFileSync(path.join(ROOT, 'src/lib/nav.ts'), 'utf8').matchAll(/path: '([a-z/-]+)'/g)].map((m) => m[1]!)]));
for (const a of articles) {
  const text = readFileSync(path.join(ROOT, 'src/content/articles', a), 'utf8'), other = a.replace(/\.(ru|en)\.md$/, (m) => (m.includes('ru') ? '.en.md' : '.ru.md'));
  if (!articles.includes(other)) problems.push(`Статья ${a}: нет перевода ${other}`);
  const v = /^verified: '?([\d.]+)'?$/m.exec(text)?.[1]; if (!v) problems.push(`Статья ${a}: не указана проверенная версия (verified)`); else if (v !== meta.version) warn.push(`Статья ${a} проверена для ${v}, данные вики сняты с ${meta.version}`);
  for (const f of ['title', 'description']) if (!new RegExp(`^${f}: '.+'$`, 'm').test(text)) problems.push(`Статья ${a}: нет поля ${f}`);
  for (const m of (/^related: \[(.*)\]$/m.exec(text)?.[1] ?? '').matchAll(/'([a-z]+)\/([^']+)'/g)) if (!ids.get(m[1]!)?.has(m[2]!)) problems.push(`Статья ${a}: неизвестная ссылка ${m[1]}/${m[2]}`);
}
for (const p of walk(path.join(ROOT, 'src/content/notes'))) {
  const m = /notes\/([a-z]+)\/(.+)\.(ru|en)\.md$/.exec(p.split(path.sep).join('/')); if (!m) { problems.push(`Непонятное имя заметки: ${p}`); continue; }
  if (!ids.get(m[1]!)?.has(m[2]!)) warn.push(`Заметка ${m[1]}/${m[2]} относится к объекту, которого нет в данных ${meta.version}`);
  if (!existsSync(p.replace(`.${m[3]}.md`, m[3] === 'ru' ? '.en.md' : '.ru.md'))) problems.push(`Заметка ${m[1]}/${m[2]}: нет второго языка`);
}
for (const p of walk(path.join(ROOT, 'src/data/updates'))) { const u = JSON.parse(readFileSync(p, 'utf8')); if (path.basename(p, '.json') !== u.id) problems.push(`${path.basename(p)}: имя файла не совпадает с id ${u.id}`); for (const r of u.relatedWikiIds) { const i = r.indexOf('/'); if (!ids.get(r.slice(0, i))?.has(r.slice(i + 1))) problems.push(`Обновление ${u.id}: неизвестная страница ${r}`); } }
for (const k of ['discordInvite', 'telegramChannel', 'telegramBot', 'youtube']) if (!community[k]) warn.push(`config/community.json: ${k} не заполнен, кнопка скрыта`);
if (!meta.released) problems.push('Данные сняты с невыпущенной версии: в публичную вики они не попадают');
for (const w of warn) console.log(`Предупреждение: ${w}`); for (const p of problems) console.error(`Ошибка: ${p}`);
console.log(`Проверено объектов: ${count}, статей: ${articles.length / 2} на двух языках. Ошибок: ${problems.length}.`); process.exit(problems.length ? 1 : 0);
