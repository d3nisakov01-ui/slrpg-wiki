import type { L10n } from './i18n.ts';
/** Правила получения, которые в моде заданы кодом, а не таблицами добычи. */
export const SOURCE_NOTE: Record<string, L10n> = {
  'gear-drop': { ru: 'Падает с монстров Системы как снаряжение: обычный монстр 5 %, элитный 15 %, мини-босс 50 %, босс врат всегда. Ранг подбирается под ваш уровень, в 75 % случаев предмет подходит вашему классу. За зачистку врат ещё одна вещь: шанс от 60 % в ранге E до 100 % в ранге S.', en: 'Drops from System monsters as gear: 5% from a normal monster, 15% from an elite, 50% from a mini-boss, always from a gate boss. The rank follows your level and 75% of drops fit your class. Clearing a gate gives one more piece: from a 60% chance at rank E to 100% at rank S.' },
  'boss-accessory': { ru: 'Падает с боссов врат с шансом 10 %. Ранг украшения равен рангу врат.', en: 'Drops from gate bosses with a 10% chance. The rank of the piece equals the gate rank.' },
  monarch: { ru: 'Падает с боссов врат с шансом 4 % и встречается в сундуках руин прорыва.', en: 'Drops from gate bosses with a 4% chance and is found in breach ruin chests.' },
  trader: { ru: 'Продаёт торговец-охотник за 1 800 золота.', en: 'Sold by the hunter trader for 1,800 gold.' },
  mending: { ru: 'Создать нельзя. С шансом 35 % одна руна восстановления выдаётся за зачистку врат.', en: 'Cannot be crafted. One mending rune is granted for clearing a gate with a 35% chance.' },
  'gate-ore': { ru: 'Встречается внутри врат своего ранга: это единственный блок, который там можно ломать.', en: 'Found inside gates of its rank: the only block you can break there.' },
  'world-ore': { ru: 'Встречается в земле обычного мира.', en: 'Found underground in the Overworld.' },
  'gate-material': { ru: 'Падает с монстров врат, ранг равен рангу врат: останки 8 %, ядро 3 %. Боссы дают материалы всегда.', en: 'Drops from gate monsters at the gate rank: remains 8%, core 3%. Bosses always give materials.' },
  trial: { ru: 'Даётся на 10 уровне и затем каждые 10 уровней. Заберите ключ во вкладке «Класс» окна Системы.', en: 'Earned at level 10 and then every 10 levels. Take it in the Class tab of the System window.' },
  rune: { ru: 'Выпадает за победу над боссом: 2 % на руну своего класса и 3 % на руну чужого, у каждого участника боя отдельно. Иногда продаётся у Торговой гильдии и на рынке рун.', en: 'Drops for a victory over a boss: 2% for a rune of your class and 3% for one of another, rolled for every fighter. Sometimes sold by the Trade Guild and on the Rune Market.' },
  'mastery-stone': { ru: 'Делается в окне навыков из 5 осколков рун и малого кристалла маны.', en: 'Made in the Skills window from 5 rune shards and a small mana crystal.' },
  shard: { ru: 'Остаётся от разобранной руны навыка: от 1 осколка за обычную до 16 за легендарную.', en: 'Left when you break a skill rune: from 1 shard for a common one to 16 for a legendary one.' },
  story: { ru: 'Выдаётся по ходу кампании. Потерянный ключ возвращается через книгу заданий.', en: 'Given during the campaign. A lost key comes back through the quest book.' },
};
