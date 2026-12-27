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
];
const RANKS = ['e', 'd', 'c', 'b', 'a', 's'];
const byRank = (id: string, rank: string): number | null => { const raw = config.find((c) => c.id === id)?.default; const list: unknown = typeof raw === 'string' ? JSON.parse(raw) : raw; const v = Array.isArray(list) ? list[RANKS.indexOf(rank)] : null; return typeof v === 'number' ? v : null; };
/** Кто сторожит сокровищницу этих врат и с каким шансом она есть; null, если тайников здесь не бывает. */
export const secretOf = (g: Gate): { keeper: L10n; chance: number } | null => { const keeper = KEEPERS.find((k) => k.gates.includes(g.id)), chance = byRank('dungeons.secretRoomChance', g.rank); return keeper && chance ? { keeper, chance } : null; };
/** Шанс получить снаряжение своего уровня за зачистку врат этого ранга. */
export const clearGearChance = (g: Gate): number | null => (g.type === 'trial' ? null : byRank('quests.gateClearGearChance', g.rank));
