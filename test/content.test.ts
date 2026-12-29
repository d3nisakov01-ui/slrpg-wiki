import { describe, expect, it } from 'vitest';
import example from '../src/data/updates/0.89.0.json';
import { articles } from '../src/lib/articles.ts';
import { gates, items, meta, monsterById, monsters, skills } from '../src/lib/data.ts';
import { resolve } from '../src/lib/entity.ts';
import { secretOf } from '../src/lib/keepers.ts';
import { L } from '../src/lib/release-schema.ts';
import { SOURCE_NOTE } from '../src/lib/source-notes.ts';
import { updates } from '../src/lib/updates.ts';
describe('данные и содержание', () => {
  it('вики построена только на выпущенной версии', () => { expect(meta.version).toBe('0.99.0'); expect(meta.released).toBeTruthy(); });
  it('у каждого предмета известно происхождение', () => expect(items.filter((i) => !i.sources.length && !i.recipes.length && !i.sourceNotes.length).map((i) => i.id)).toEqual([]));
  it('для всех правил получения есть текст', () => expect([...new Set(items.flatMap((i) => i.sourceNotes))].filter((n) => !SOURCE_NOTE[n])).toEqual([]));
  it('демонстрационный путь: врата, босс, атака, добыча, применение', () => {
    const gate = gates.find((g) => g.id === 'kasaka_lair')!; const boss = monsterById(gate.boss.monster)!; expect(boss.id).toBe('kasaka');
    const worst = [...boss.attacks].sort((a, b) => b.damage - a.damage)[0]!; expect(worst.damage).toBeGreaterThan(1);
    const drop = boss.drops.find((d) => d.item === 'kasaka_fang')!; expect(drop.chance).toBe(0.12); expect(items.find((i) => i.id === drop.item)!.classId).toBe('assassin');
  });
  it('у всех боссов есть атаки и портрет', () => expect(monsters.filter((m) => m.kind === 'boss' && (!m.attacks.length || !m.image)).map((m) => m.id)).toEqual([]));
  it('у навыков заполнены уровни', () => expect(skills.filter((s) => s.type === 'active' && !s.levels.length).map((s) => s.id)).toEqual([]));
  it('связанные страницы статей существуют', () => expect(articles.flatMap((a) => a.related).filter((r) => !resolve(r))).toEqual([]));
  it('архив обновлений отсортирован, свежая версия первая', () => { expect(updates[0]!.version).toBe('0.99.0'); expect(updates.length).toBe(15); });
  it('у обычных врат известен хранитель тайника, у испытаний и больших подземелий его нет', () => { expect(gates.filter((g) => (g.type === 'normal' || g.type === 'raid') && !secretOf(g)).map((g) => g.id)).toEqual([]); expect(gates.filter((g) => (g.type === 'grand' || g.type === 'trial') && secretOf(g)).map((g) => g.id)).toEqual([]); expect(secretOf(gates.find((g) => g.id === 'kasaka_lair')!)!.chance).toBe(0.2); });
  it('формат выпуска отвергает чужие ссылки и лишние поля', () => {
    expect(L.safeParse(example).success).toBe(true); expect(L.safeParse({ ...example, curseForgeFileUrl: 'https://evil.example/files/1' }).success).toBe(false); expect(L.safeParse({ ...example, token: 'x' }).success).toBe(false); expect(L.safeParse({ ...example, publishedAt: null }).success).toBe(false);
  });
});
