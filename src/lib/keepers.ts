import { config, type Gate } from './data.ts';
import type { L10n } from './i18n.ts';
/** Хранители тайных сокровищниц. В моде стиль врат задан кодом (DungeonFamily, SecretKeeper), таблиц для экспорта нет. */
const KEEPERS: (L10n & { gates: string[] })[] = [
  { ru: 'Хранитель краденого', en: 'Keeper of Stolen Goods', gates: 'goblin_warren'.split(' ') },
  { ru: 'Проклятый страж склепа', en: 'Cursed Crypt Warden', gates: 'flooded_crypt sunken_barracks bone_halls igris_lair arch_lich_lair metus_lair'.split(' ') },
  { ru: 'Хранитель ледяных кристаллов', en: 'Keeper of the Ice Crystals', gates: 'frost_hollow frozen_keep baruka_lair iron_lair sillad_lair'.split(' ') },
  { ru: 'Болотный страж', en: 'Swamp Warden', gates: 'swamp_ruins kasaka_lair naga_chief_lair'.split(' ') },
  { ru: 'Грибной защитник', en: 'Fungal Protector', gates: 'fungal_cavern querehsha_lair'.split(' ') },
  { ru: 'Хранитель оружейной', en: 'Keeper of the Armory', gates: 'orc_stronghold tusk_lair tarnak_lair rakan_lair kim_chul_lair'.split(' ') },
  { ru: 'Древний каменный страж', en: 'Ancient Stone Warden', gates: 'kobold_mine dongsuk_lair'.split(' ') },
  { ru: 'Страж коконов', en: 'Warden of the Cocoons', gates: 'spider_nest ant_queen_lair beru_lair'.split(' ') },
  { ru: 'Хранитель пепла', en: 'Keeper of the Ashes', gates: 'infernal_pit nether_vault cerberus_lair greed_lair vulcan_lair baran_lair antares_lair raid_abyssal_siege'.split(' ') },
  { ru: 'Хранитель святыни', en: 'Keeper of the Shrine', gates: 'sand_tomb thomas_lair architect_lair gate_giant_lair taeshik_lair'.split(' ') },
  { ru: 'Хранитель теней', en: 'Shadow Keeper', gates: 'abyssal_throne kasel_lair yogumunt_lair legia_lair dongsoo_lair'.split(' ') },
  { ru: 'Хранитель кристаллов', en: 'Keeper of the Crystals', gates: 'crystal_cavern'.split(' ') },
  { ru: 'Обитатель стоков', en: 'Drain Dweller', gates: ['old_sewers'] },
  { ru: 'Страж затонувшего сундука', en: 'Guard of the Sunken Chest', gates: ['drowned_grotto'] },
  { ru: 'Гончая склепа', en: 'Hound of the Crypt', gates: ['hunter_graveyard'] },
  { ru: 'Старый шрамованный медведь', en: 'Old Scarred Bear', gates: ['beast_den'] },
  { ru: 'Безмолвный проповедник', en: 'Silent Preacher', gates: ['gargoyle_chapel'] },
  { ru: 'Страж горнила', en: 'Warden of the Furnace', gates: ['golem_forge'] },
  { ru: 'Зверь ковена', en: 'Beast of the Coven', gates: ['witch_forest'] },
  { ru: 'Хранитель зеркал', en: 'Keeper of the Mirrors', gates: ['mirror_palace'] },
];
const RANKS = ['e', 'd', 'c', 'b', 'a', 's'];
const byRank = (id: string, rank: string): number | null => { const raw = config.find((c) => c.id === id)?.default; const list: unknown = typeof raw === 'string' ? JSON.parse(raw) : raw; const v = Array.isArray(list) ? list[RANKS.indexOf(rank)] : null; return typeof v === 'number' ? v : null; };
/** Кто сторожит сокровищницу этих врат и с каким шансом она есть; null, если тайников здесь не бывает. */
export const secretOf = (g: Gate): { keeper: L10n; chance: number } | null => { const keeper = KEEPERS.find((k) => k.gates.includes(g.id)), chance = byRank('dungeons.secretRoomChance', g.rank); return keeper && chance ? { keeper, chance } : null; };
/** Шанс получить снаряжение своего уровня за зачистку врат этого ранга. */
export const clearGearChance = (g: Gate): number | null => (g.type === 'trial' ? null : byRank('quests.gateClearGearChance', g.rank));

/** Боссы врат 0.97 без собственного вида: выросший монстр с четырьмя атаками. Атаки и особенности заданы кодом (GateLords, SecretKeeper), названия атак дала вики. */
const MOVES = {
  slam: { ru: 'Удар вокруг себя', en: 'Blow all around', windup: 1.4, how: { ru: 'отойдите от босса', en: 'step away from the boss' } },
  sweep: { ru: 'Широкий взмах', en: 'Wide swing', windup: 1.1, how: { ru: 'зайдите боссу за спину', en: 'get behind the boss' } },
  charge: { ru: 'Рывок', en: 'Charge', windup: 1.4, how: { ru: 'отойдите в сторону от полосы', en: 'step aside from the lane' } },
  rain: { ru: 'Обвал', en: 'Falling rocks', windup: 1.6, how: { ru: 'выйдите из кругов на полу', en: 'leave the circles on the floor' } },
  nova: { ru: 'Кольцо', en: 'Ring', windup: 1.7, how: { ru: 'встаньте вплотную к боссу или далеко от него', en: 'stand right at the boss or far away' } },
  volley: { ru: 'Три полосы', en: 'Three lanes', windup: 1.3, how: { ru: 'встаньте между полосами', en: 'stand between the lanes' } },
} as const;
const POOLS: L10n = { ru: 'Обвал оставляет на полу ядовитые пятна, не стойте в них.', en: 'Falling rocks leave poisonous pools on the floor: do not stand in them.' };
const STONE: L10n = { ru: 'Босс твёрд как камень и открывается только сразу после своей атаки: тогда и бейте.', en: 'The boss is hard as rock and open only right after its own attack: strike then.' };
const LORDS: Record<string, { moves: (keyof typeof MOVES)[]; trait?: L10n }> = {
  old_sewers: { moves: ['charge', 'rain', 'slam', 'nova'], trait: POOLS },
  drowned_grotto: { moves: ['slam', 'charge', 'rain', 'nova'], trait: { ru: `${STONE.ru} Его удары замедляют.`, en: `${STONE.en} Its blows slow you.` } },
  hunter_graveyard: { moves: ['sweep', 'rain', 'nova', 'slam'], trait: { ru: 'Босс лечится, когда попадает по вам, и ослабляет. Лучше отойти, чем обменяться ударами.', en: 'The boss heals when it hits you and weakens you. Better to step away than to trade blows.' } },
  beast_den: { moves: ['sweep', 'charge', 'slam', 'volley'] },
  gargoyle_chapel: { moves: ['volley', 'nova', 'slam', 'rain'], trait: { ru: `${STONE.ru} Его удары ослабляют.`, en: `${STONE.en} Its blows weaken you.` } },
  witch_forest: { moves: ['rain', 'volley', 'nova', 'sweep'], trait: POOLS },
  mirror_palace: { moves: ['sweep', 'volley', 'nova', 'charge'], trait: { ru: 'Если отойти дальше шести блоков, босс появится рядом с вами. Его удары ослабляют.', en: 'If you go farther than six blocks, the boss appears beside you. Its blows weaken you.' } },
};
/** Особый босс этих врат: его атаки и особенность; null, если у босса есть своя страница. */
export const lordOf = (g: Gate) => { const l = LORDS[g.id]; return l ? { trait: l.trait ?? null, moves: l.moves.map((m) => MOVES[m]) } : null; };
