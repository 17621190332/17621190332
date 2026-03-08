import React, { useState } from 'react';

export interface SpiritRoot {
  id: string;
  name: string;
  nameCn: string;
  type: 'metal' | 'wood' | 'water' | 'fire' | 'earth' | 'thunder' | 'wind' | 'ice' | 'light' | 'dark' | 'chaos';
  grade: 'mortal' | 'spiritual' | 'heavenly' | 'immortal' | 'chaos';
  aptitudeBonus: {
    [stat: string]: number;
  };
  cultivationSpeed: number;
  skills: string[];
  description: string;
}

export interface HeavenlyTribulation {
  id: string;
  name: string;
  nameCn: string;
  realm: string;
  difficulty: number;
  waves: {
    name: string;
    damage: number;
    duration: number;
    effects: string[];
  }[];
  rewards: {
    exp: number;
    statBonus: { [stat: string]: number };
    titles: string[];
  };
  failurePenalty: {
    expLoss: number;
    realmDrop: boolean;
  };
}

export interface CharacterAptitude {
  strength: number;
  constitution: number;
  agility: number;
  intelligence: number;
  willpower: number;
  perception: number;
  charisma: number;
  luck: number;
}

export interface FiveElements {
  metal: number;
  wood: number;
  water: number;
  fire: number;
  earth: number;
  balance: number;
}

export interface Title {
  id: string;
  name: string;
  nameCn: string;
  type: 'combat' | 'social' | 'exploration' | 'achievement' | 'special';
  grade: 'common' | 'rare' | 'epic' | 'legendary' | 'mythic';
  effects: {
    stat: string;
    bonus: number;
  }[];
  requirements: {
    type: string;
    value: number | string;
  }[];
  description: string;
  icon: string;
}

export interface Reputation {
  factionId: string;
  factionName: string;
  level: number;
  points: number;
  title: string;
  benefits: string[];
}

export interface BranchStory {
  id: string;
  name: string;
  nameCn: string;
  description: string;
  branches: {
    id: string;
    name: string;
    condition: {
      karma?: number;
      relationship?: { [npcId: string]: number };
      items?: string[];
      choices?: string[];
    };
    dialogues: {
      id: string;
      speaker: string;
      content: string;
      choices?: {
        id: string;
        text: string;
        karmaEffect: number;
        nextId: string;
      }[];
    }[];
    ending: {
      id: string;
      name: string;
      type: 'good' | 'neutral' | 'bad' | 'secret';
      rewards: {
        exp: number;
        gold: number;
        items: string[];
        titles: string[];
      };
    };
  }[];
}

export interface HiddenQuest {
  id: string;
  name: string;
  nameCn: string;
  type: 'exploration' | 'collection' | 'secret_boss' | 'time_limited' | 'chain';
  triggerCondition: {
    zone?: string;
    time?: { start: number; end: number };
    weather?: string;
    items?: string[];
    karma?: number;
    random?: number;
  };
  steps: {
    id: string;
    description: string;
    objective: string;
    hints: string[];
  }[];
  rewards: {
    exp: number;
    gold: number;
    items: string[];
    titles: string[];
    reputation?: { [faction: string]: number };
  };
  timeLimit?: number;
}

export interface GiftItem {
  id: string;
  name: string;
  nameCn: string;
  type: 'flower' | 'food' | 'artifact' | 'material' | 'special';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  affectionBonus: number;
  preferredBy: string[];
  description: string;
}

export const SPIRIT_ROOTS: SpiritRoot[] = [
  { id: 'metal_root', name: 'Metal Spirit Root', nameCn: '金灵根', type: 'metal', grade: 'mortal', aptitudeBonus: { attack: 20, defense: 10 }, cultivationSpeed: 1.0, skills: ['金刃术', '金刚护体'], description: '金属性灵根，擅长攻击与防御' },
  { id: 'wood_root', name: 'Wood Spirit Root', nameCn: '木灵根', type: 'wood', grade: 'mortal', aptitudeBonus: { max_hp: 100, hp_regen: 5 }, cultivationSpeed: 1.0, skills: ['枯木逢春', '藤蔓缠绕'], description: '木属性灵根，擅长治疗与控制' },
  { id: 'water_root', name: 'Water Spirit Root', nameCn: '水灵根', type: 'water', grade: 'mortal', aptitudeBonus: { max_mp: 50, mp_regen: 3 }, cultivationSpeed: 1.0, skills: ['水盾术', '冰封千里'], description: '水属性灵根，擅长防御与控制' },
  { id: 'fire_root', name: 'Fire Spirit Root', nameCn: '火灵根', type: 'fire', grade: 'mortal', aptitudeBonus: { attack: 30, crit_rate: 5 }, cultivationSpeed: 1.0, skills: ['火球术', '烈焰焚天'], description: '火属性灵根，擅长攻击与爆发' },
  { id: 'earth_root', name: 'Earth Spirit Root', nameCn: '土灵根', type: 'earth', grade: 'mortal', aptitudeBonus: { defense: 30, max_hp: 50 }, cultivationSpeed: 1.0, skills: ['土墙术', '大地守护'], description: '土属性灵根，擅长防御与生存' },
  { id: 'thunder_root', name: 'Thunder Spirit Root', nameCn: '雷灵根', type: 'thunder', grade: 'spiritual', aptitudeBonus: { attack: 25, speed: 15 }, cultivationSpeed: 1.5, skills: ['雷击术', '天雷破'], description: '雷属性灵根，攻击凌厉，修炼速度较快' },
  { id: 'wind_root', name: 'Wind Spirit Root', nameCn: '风灵根', type: 'wind', grade: 'spiritual', aptitudeBonus: { speed: 30, dodge: 10 }, cultivationSpeed: 1.5, skills: ['风刃术', '御风而行'], description: '风属性灵根，身法敏捷，修炼速度较快' },
  { id: 'ice_root', name: 'Ice Spirit Root', nameCn: '冰灵根', type: 'ice', grade: 'spiritual', aptitudeBonus: { magic_attack: 25, slow_effect: 20 }, cultivationSpeed: 1.5, skills: ['冰锥术', '绝对零度'], description: '冰属性灵根，擅长控制与魔法攻击' },
  { id: 'light_root', name: 'Light Spirit Root', nameCn: '光灵根', type: 'light', grade: 'heavenly', aptitudeBonus: { all_stats: 10, healing: 30 }, cultivationSpeed: 2.0, skills: ['圣光术', '神圣审判'], description: '光属性灵根，稀有天灵根，修炼速度极快' },
  { id: 'dark_root', name: 'Dark Spirit Root', nameCn: '暗灵根', type: 'dark', grade: 'heavenly', aptitudeBonus: { attack: 40, crit_damage: 20 }, cultivationSpeed: 2.0, skills: ['暗影术', '死亡之触'], description: '暗属性灵根，稀有天灵根，修炼速度极快' },
  { id: 'chaos_root', name: 'Chaos Spirit Root', nameCn: '混沌灵根', type: 'chaos', grade: 'chaos', aptitudeBonus: { all_stats: 30 }, cultivationSpeed: 3.0, skills: ['混沌之力', '天地同寿'], description: '传说中的混沌灵根，万中无一' }
];

export const HEAVENLY_TRIBULATIONS: HeavenlyTribulation[] = [
  {
    id: 'foundation_tribulation',
    name: 'Foundation Tribulation',
    nameCn: '筑基天劫',
    realm: 'foundation',
    difficulty: 1,
    waves: [
      { name: '第一劫：风劫', damage: 500, duration: 30, effects: ['减速50%', '持续伤害'] },
      { name: '第二劫：火劫', damage: 800, duration: 20, effects: ['灼烧', '防御降低'] },
      { name: '第三劫：雷劫', damage: 1200, duration: 10, effects: ['麻痹', '致命伤害'] }
    ],
    rewards: { exp: 10000, statBonus: { max_hp: 200, max_mp: 100 }, titles: ['筑基修士'] },
    failurePenalty: { expLoss: 5000, realmDrop: false }
  },
  {
    id: 'golden_core_tribulation',
    name: 'Golden Core Tribulation',
    nameCn: '金丹天劫',
    realm: 'golden_core',
    difficulty: 2,
    waves: [
      { name: '第一劫：心魔劫', damage: 0, duration: 60, effects: ['幻象', '精神攻击'] },
      { name: '第二劫：五行劫', damage: 2000, duration: 45, effects: ['五行伤害', '属性削弱'] },
      { name: '第三劫：九天雷劫', damage: 5000, duration: 30, effects: ['致命伤害', '无法闪避'] }
    ],
    rewards: { exp: 100000, statBonus: { max_hp: 500, max_mp: 250, attack: 50 }, titles: ['金丹真人'] },
    failurePenalty: { expLoss: 50000, realmDrop: true }
  },
  {
    id: 'nascent_soul_tribulation',
    name: 'Nascent Soul Tribulation',
    nameCn: '元婴天劫',
    realm: 'nascent_soul',
    difficulty: 3,
    waves: [
      { name: '第一劫：情劫', damage: 0, duration: 120, effects: ['情感折磨', '道心动摇'] },
      { name: '第二劫：因果劫', damage: 5000, duration: 60, effects: ['业力反噬', '无法治疗'] },
      { name: '第三劫：天罚雷劫', damage: 15000, duration: 45, effects: ['毁灭打击', '必死一击'] }
    ],
    rewards: { exp: 500000, statBonus: { max_hp: 1500, max_mp: 750, attack: 150, defense: 75 }, titles: ['元婴尊者'] },
    failurePenalty: { expLoss: 200000, realmDrop: true }
  },
  {
    id: 'immortal_tribulation',
    name: 'Immortal Ascension Tribulation',
    nameCn: '飞升天劫',
    realm: 'immortal',
    difficulty: 5,
    waves: [
      { name: '第一劫：轮回劫', damage: 0, duration: 300, effects: ['轮回幻境', '记忆剥夺'] },
      { name: '第二劫：灭世劫', damage: 50000, duration: 120, effects: ['世界崩塌', '全属性削弱'] },
      { name: '第三劫：混沌劫', damage: 100000, duration: 60, effects: ['混沌之力', '存在抹杀'] }
    ],
    rewards: { exp: 10000000, statBonus: { max_hp: 100000, max_mp: 50000, attack: 10000, defense: 5000 }, titles: ['飞升仙人'] },
    failurePenalty: { expLoss: 5000000, realmDrop: true }
  }
];

export const TITLES: Title[] = [
  { id: 'novice_cultivator', name: 'Novice Cultivator', nameCn: '初入仙途', type: 'achievement', grade: 'common', effects: [{ stat: 'exp_bonus', bonus: 5 }], requirements: [{ type: 'level', value: 1 }], description: '踏入修仙之路', icon: '🌟' },
  { id: 'foundation_master', name: 'Foundation Master', nameCn: '筑基大师', type: 'achievement', grade: 'rare', effects: [{ stat: 'max_hp', bonus: 200 }, { stat: 'max_mp', bonus: 100 }], requirements: [{ type: 'realm', value: 'foundation' }], description: '成功筑基', icon: '⚔️' },
  { id: 'golden_core_adept', name: 'Golden Core Adept', nameCn: '金丹高手', type: 'achievement', grade: 'epic', effects: [{ stat: 'attack', bonus: 50 }, { stat: 'defense', bonus: 25 }], requirements: [{ type: 'realm', value: 'golden_core' }], description: '金丹大成', icon: '🔮' },
  { id: 'nascent_soul_master', name: 'Nascent Soul Master', nameCn: '元婴宗师', type: 'achievement', grade: 'legendary', effects: [{ stat: 'all_stats', bonus: 30 }], requirements: [{ type: 'realm', value: 'nascent_soul' }], description: '元婴出窍', icon: '👑' },
  { id: 'immortal_ascended', name: 'Immortal Ascended', nameCn: '飞升仙人', type: 'achievement', grade: 'mythic', effects: [{ stat: 'all_stats', bonus: 100 }, { stat: 'immortal_power', bonus: 1 }], requirements: [{ type: 'realm', value: 'immortal' }], description: '飞升成仙', icon: '✨' },
  { id: 'demon_slayer', name: 'Demon Slayer', nameCn: '斩妖除魔', type: 'combat', grade: 'rare', effects: [{ stat: 'damage_to_demon', bonus: 20 }], requirements: [{ type: 'monsters_killed', value: 1000 }], description: '斩杀1000只妖魔', icon: '🗡️' },
  { id: 'treasure_hunter', name: 'Treasure Hunter', nameCn: '寻宝达人', type: 'exploration', grade: 'epic', effects: [{ stat: 'drop_rate', bonus: 15 }], requirements: [{ type: 'chests_opened', value: 500 }], description: '开启500个宝箱', icon: '💎' },
  { id: 'social_butterfly', name: 'Social Butterfly', nameCn: '人脉广阔', type: 'social', grade: 'rare', effects: [{ stat: 'reputation_bonus', bonus: 10 }], requirements: [{ type: 'friends', value: 50 }], description: '结交50位好友', icon: '🤝' },
  { id: 'karma_master', name: 'Karma Master', nameCn: '善恶大师', type: 'special', grade: 'legendary', effects: [{ stat: 'karma_effect', bonus: 50 }], requirements: [{ type: 'karma', value: 1000 }], description: '善恶值达到1000', icon: '☯️' },
  { id: 'hidden_master', name: 'Hidden Master', nameCn: '隐世高人', type: 'special', grade: 'mythic', effects: [{ stat: 'stealth', bonus: 100 }, { stat: 'crit_damage', bonus: 50 }], requirements: [{ type: 'hidden_quests', value: 10 }], description: '完成10个隐藏任务', icon: '🌙' }
];

export const BRANCH_STORIES: BranchStory[] = [
  {
    id: 'story_love_fate',
    name: 'Love and Fate',
    nameCn: '情缘劫',
    description: '一段跨越修仙界的情缘，将如何抉择？',
    branches: [
      {
        id: 'lu_xueqi_route',
        name: '冰山雪莲',
        condition: { relationship: { 'lu_xueqi': 80 } },
        dialogues: [
          { id: 'd1', speaker: '陆雪琪', content: '你...为何总是出现在我身边？', choices: [
            { id: 'c1', text: '因为我想守护你', karmaEffect: 10, nextId: 'd2' },
            { id: 'c2', text: '只是巧合罢了', karmaEffect: -5, nextId: 'd3' }
          ]},
          { id: 'd2', speaker: '陆雪琪', content: '守护我...？你可知，修仙之路，情字最是伤人...' },
          { id: 'd3', speaker: '陆雪琪', content: '巧合...？呵，也许吧...' }
        ],
        ending: { id: 'good_ending', name: '仙侣情缘', type: 'good', rewards: { exp: 50000, gold: 10000, items: ['仙侣信物'], titles: ['情比金坚'] } }
      },
      {
        id: 'zhang_xiaofan_route',
        name: '兄弟情深',
        condition: { relationship: { 'zhang_xiaofan': 80 } },
        dialogues: [
          { id: 'd1', speaker: '张小凡', content: '师弟，无论发生什么，我都会站在你这边！', choices: [
            { id: 'c1', text: '谢谢你，师兄', karmaEffect: 5, nextId: 'd2' },
            { id: 'c2', text: '我们永远是兄弟', karmaEffect: 10, nextId: 'd2' }
          ]},
          { id: 'd2', speaker: '张小凡', content: '嗯！我们一起闯荡修仙界！' }
        ],
        ending: { id: 'friendship_ending', name: '义结金兰', type: 'good', rewards: { exp: 40000, gold: 8000, items: ['金兰谱'], titles: ['义薄云天'] } }
      }
    ]
  },
  {
    id: 'story_good_evil',
    name: 'Good and Evil',
    nameCn: '善恶抉择',
    description: '正邪之间，你将如何选择？',
    branches: [
      {
        id: 'righteous_path',
        name: '正道之路',
        condition: { karma: 500 },
        dialogues: [
          { id: 'd1', speaker: '周半仙', content: '你心性纯良，正是修仙的好苗子。', choices: [
            { id: 'c1', text: '弟子愿走正道', karmaEffect: 20, nextId: 'd2' }
          ]},
          { id: 'd2', speaker: '周半仙', content: '好！正道虽难，但终成正果！' }
        ],
        ending: { id: 'righteous_ending', name: '正道巅峰', type: 'good', rewards: { exp: 60000, gold: 15000, items: ['正道令'], titles: ['正道领袖'] } }
      },
      {
        id: 'demon_path',
        name: '魔道之路',
        condition: { karma: -500 },
        dialogues: [
          { id: 'd1', speaker: '神秘人', content: '你的心中充满了黑暗...这正是魔道所需要的。', choices: [
            { id: 'c1', text: '力量才是真理', karmaEffect: -20, nextId: 'd2' }
          ]},
          { id: 'd2', speaker: '神秘人', content: '很好...魔道将赐予你无尽的力量！' }
        ],
        ending: { id: 'demon_ending', name: '魔道至尊', type: 'bad', rewards: { exp: 60000, gold: 15000, items: ['魔道令'], titles: ['魔道至尊'] } }
      },
      {
        id: 'neutral_path',
        name: '逍遥之道',
        condition: { karma: 0 },
        dialogues: [
          { id: 'd1', speaker: '隐士', content: '善恶皆是虚妄，唯有逍遥自在才是真。', choices: [
            { id: 'c1', text: '我愿走自己的路', karmaEffect: 0, nextId: 'd2' }
          ]},
          { id: 'd2', speaker: '隐士', content: '随心而行，方得自在。' }
        ],
        ending: { id: 'neutral_ending', name: '逍遥散人', type: 'neutral', rewards: { exp: 50000, gold: 12000, items: ['逍遥扇'], titles: ['逍遥散人'] } }
      }
    ]
  }
];

export const HIDDEN_QUESTS: HiddenQuest[] = [
  {
    id: 'hidden_ancient_tomb',
    name: 'Ancient Tomb Secret',
    nameCn: '古墓秘闻',
    type: 'exploration',
    triggerCondition: { zone: '幽暗森林', time: { start: 0, end: 6 }, random: 0.01 },
    steps: [
      { id: 's1', description: '在深夜时分，幽暗森林深处传来诡异的声音', objective: '前往幽暗森林深处调查', hints: ['深夜时分', '森林深处', '注意声音'] },
      { id: 's2', description: '发现一座隐藏的古墓入口', objective: '进入古墓', hints: ['入口被藤蔓遮盖'] },
      { id: 's3', description: '古墓中隐藏着上古修士的传承', objective: '找到传承', hints: ['小心机关', '解开封印'] }
    ],
    rewards: { exp: 100000, gold: 50000, items: ['上古传承', '古墓令牌'], titles: ['古墓探险者'], reputation: { '探险者公会': 500 } }
  },
  {
    id: 'hidden_dragon_vein',
    name: 'Dragon Vein Discovery',
    nameCn: '龙脉现世',
    type: 'secret_boss',
    triggerCondition: { items: ['龙鳞', '凤羽'], karma: 500, random: 0.005 },
    steps: [
      { id: 's1', description: '收集龙鳞和凤羽后，感应到龙脉的气息', objective: '感应龙脉位置', hints: ['需要龙鳞和凤羽', '善恶值500以上'] },
      { id: 's2', description: '龙脉守护者出现', objective: '击败龙脉守护者', hints: ['守护者实力强大', '准备充分'] },
      { id: 's3', description: '获得龙脉认可', objective: '吸收龙脉之力', hints: ['龙脉之力可提升资质'] }
    ],
    rewards: { exp: 500000, gold: 200000, items: ['龙脉之心', '真龙之血'], titles: ['龙脉传人'], reputation: { '修仙界': 1000 } }
  },
  {
    id: 'hidden_time_loop',
    name: 'Time Loop Mystery',
    nameCn: '时空轮回',
    type: 'chain',
    triggerCondition: { zone: '时空裂隙', random: 0.001 },
    steps: [
      { id: 's1', description: '意外进入时空裂隙，陷入时间循环', objective: '找到打破循环的方法', hints: ['每次循环都有细微变化', '注意细节'] },
      { id: 's2', description: '发现循环的真相', objective: '解开时空之谜', hints: ['需要智慧', '需要耐心'] },
      { id: 's3', description: '打破时间循环', objective: '逃离时空裂隙', hints: ['找到关键节点'] }
    ],
    rewards: { exp: 1000000, gold: 500000, items: ['时空之钥', '轮回珠'], titles: ['时空行者'], reputation: { '神秘组织': 2000 } },
    timeLimit: 3600
  }
];

export const GIFT_ITEMS: GiftItem[] = [
  { id: 'spirit_flower', name: 'Spirit Flower', nameCn: '灵花', type: 'flower', rarity: 'common', affectionBonus: 10, preferredBy: ['lu_xueqi'], description: '散发灵气的花朵' },
  { id: 'immortal_wine', name: 'Immortal Wine', nameCn: '仙酿', type: 'food', rarity: 'rare', affectionBonus: 30, preferredBy: ['zhou_banxian', 'tian_buyi'], description: '仙人酿造的美酒' },
  { id: 'jade_pendant', name: 'Jade Pendant', nameCn: '玉佩', type: 'artifact', rarity: 'epic', affectionBonus: 50, preferredBy: ['lu_xueqi', 'zhang_xiaofan'], description: '精美的玉佩，蕴含灵力' },
  { id: 'spirit_stone', name: 'Spirit Stone', nameCn: '灵石', type: 'material', rarity: 'common', affectionBonus: 15, preferredBy: [], description: '修炼必备的灵石' },
  { id: 'heart_jade', name: 'Heart Jade', nameCn: '心玉', type: 'special', rarity: 'legendary', affectionBonus: 100, preferredBy: ['lu_xueqi'], description: '传说能传达心意的神奇玉石' }
];

export const SpiritRootPanel: React.FC<{
  currentRoot: SpiritRoot | null;
  availableRoots: SpiritRoot[];
  onSelect: (rootId: string) => void;
}> = ({ currentRoot, availableRoots, onSelect }) => {
  const gradeColors: Record<string, string> = {
    mortal: '#9ca3af',
    spiritual: '#4ade80',
    heavenly: '#60a5fa',
    immortal: '#fbbf24',
    chaos: '#a855f7'
  };

  return (
    <div className="space-y-4">
      {currentRoot ? (
        <div className="p-4 rounded bg-gradient-to-r from-purple-900/30 to-blue-900/30 border border-purple-500/30">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-bold text-lg" style={{ color: gradeColors[currentRoot.grade] }}>
              {currentRoot.nameCn}
            </h3>
            <span className="text-xs px-2 py-1 rounded" style={{ backgroundColor: gradeColors[currentRoot.grade] + '30', color: gradeColors[currentRoot.grade] }}>
              {currentRoot.grade === 'mortal' ? '凡品' : currentRoot.grade === 'spiritual' ? '灵品' : currentRoot.grade === 'heavenly' ? '天品' : currentRoot.grade === 'immortal' ? '仙品' : '混沌'}
            </span>
          </div>
          <p className="text-sm text-gray-400 mb-2">{currentRoot.description}</p>
          <div className="text-xs text-gray-400 mb-2">修炼速度: <span className="text-green-400">x{currentRoot.cultivationSpeed}</span></div>
          <div className="flex gap-2 flex-wrap mb-2">
            {Object.entries(currentRoot.aptitudeBonus).map(([stat, bonus]) => (
              <span key={stat} className="text-xs px-2 py-1 rounded bg-gray-700 text-green-400">
                +{bonus} {stat}
              </span>
            ))}
          </div>
          <div className="flex gap-2 flex-wrap">
            {currentRoot.skills.map(skill => (
              <span key={skill} className="text-xs px-2 py-1 rounded bg-purple-700/50 text-purple-300">
                {skill}
              </span>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <h3 className="font-bold text-sm text-gray-300 mb-3">选择灵根</h3>
          <div className="grid grid-cols-2 gap-2">
            {availableRoots.map(root => (
              <div
                key={root.id}
                className="p-3 rounded bg-gray-800/50 border border-gray-600 cursor-pointer hover:border-purple-500/50 transition-all"
                onClick={() => onSelect(root.id)}
              >
                <div className="font-bold text-sm" style={{ color: gradeColors[root.grade] }}>{root.nameCn}</div>
                <div className="text-xs text-gray-400">{root.type}</div>
                <div className="text-xs text-green-400 mt-1">修炼速度 x{root.cultivationSpeed}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export const TribulationPanel: React.FC<{
  currentRealm: string;
  tribulationProgress: number;
  onStartTribulation: () => void;
  onPrepare: () => void;
}> = ({ currentRealm, tribulationProgress, onStartTribulation, onPrepare }) => {
  const tribulation = HEAVENLY_TRIBULATIONS.find(t => t.realm === currentRealm);
  
  if (!tribulation) {
    return (
      <div className="text-center text-gray-400 py-8">
        当前境界无需渡劫
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="p-4 rounded bg-gradient-to-r from-red-900/30 to-orange-900/30 border border-red-500/30">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-bold text-lg text-red-300">{tribulation.nameCn}</h3>
          <span className="text-xs text-red-400">难度: {'★'.repeat(tribulation.difficulty)}</span>
        </div>
        
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs text-gray-400">渡劫准备度</span>
            <div className="flex-1 h-3 bg-gray-800 rounded overflow-hidden">
              <div className="h-full bg-gradient-to-r from-red-500 to-orange-500" style={{ width: `${tribulationProgress}%` }} />
            </div>
            <span className="text-xs text-gray-400">{tribulationProgress}%</span>
          </div>
        </div>

        <div className="space-y-2 mb-4">
          {tribulation.waves.map((wave, index) => (
            <div key={index} className="p-2 rounded bg-gray-800/50 border border-gray-700">
              <div className="font-bold text-sm text-red-300">{wave.name}</div>
              <div className="text-xs text-gray-400">伤害: {wave.damage} | 持续: {wave.duration}秒</div>
              <div className="flex gap-1 mt-1 flex-wrap">
                {wave.effects.map((e, i) => (
                  <span key={i} className="text-xs px-1 py-0.5 rounded bg-red-900/50 text-red-300">{e}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-2">
          <button
            className="flex-1 py-2 rounded bg-orange-600/50 hover:bg-orange-600/70 text-white"
            onClick={onPrepare}
          >
            准备渡劫
          </button>
          <button
            className="flex-1 py-2 rounded bg-red-600/50 hover:bg-red-600/70 text-white font-bold"
            onClick={onStartTribulation}
            disabled={tribulationProgress < 100}
          >
            {tribulationProgress >= 100 ? '开始渡劫' : '准备不足'}
          </button>
        </div>
      </div>

      <div className="p-3 rounded bg-gray-800/50 border border-gray-700">
        <h4 className="text-sm font-bold text-gray-300 mb-2">成功奖励</h4>
        <div className="text-xs text-gray-400">
          经验: <span className="text-green-400">{tribulation.rewards.exp}</span>
          {tribulation.rewards.titles.map(t => (
            <span key={t} className="ml-2 text-yellow-400">称号: {t}</span>
          ))}
        </div>
        <h4 className="text-sm font-bold text-gray-300 mt-2 mb-1">失败惩罚</h4>
        <div className="text-xs text-red-400">
          经验损失: {tribulation.failurePenalty.expLoss}
          {tribulation.failurePenalty.realmDrop && ' | 境界下降'}
        </div>
      </div>
    </div>
  );
};

export const AptitudePanel: React.FC<{
  aptitude: CharacterAptitude;
  points: number;
  onAllocate: (stat: string, amount: number) => void;
}> = ({ aptitude, points, onAllocate }) => {
  const statNames: Record<string, string> = {
    strength: '力量',
    constitution: '体质',
    agility: '敏捷',
    intelligence: '智力',
    willpower: '意志',
    perception: '感知',
    charisma: '魅力',
    luck: '幸运'
  };

  const statColors: Record<string, string> = {
    strength: '#ef4444',
    constitution: '#f97316',
    agility: '#22c55e',
    intelligence: '#3b82f6',
    willpower: '#8b5cf6',
    perception: '#06b6d4',
    charisma: '#ec4899',
    luck: '#eab308'
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-bold text-sm text-gray-300">资质属性</h3>
        <span className="text-xs text-yellow-400">剩余点数: {points}</span>
      </div>
      
      {(Object.entries(aptitude) as [keyof CharacterAptitude, number][]).map(([stat, value]) => (
        <div key={stat} className="flex items-center gap-2">
          <span className="text-xs w-12" style={{ color: statColors[stat] }}>{statNames[stat]}</span>
          <div className="flex-1 h-4 bg-gray-800 rounded overflow-hidden">
            <div className="h-full transition-all" style={{ width: `${Math.min(value, 100)}%`, backgroundColor: statColors[stat] }} />
          </div>
          <span className="text-xs text-gray-400 w-8">{value}</span>
          <div className="flex gap-1">
            <button
              className="w-6 h-6 rounded bg-gray-700 hover:bg-gray-600 text-xs"
              onClick={() => onAllocate(stat, -1)}
              disabled={value <= 0}
            >-</button>
            <button
              className="w-6 h-6 rounded bg-purple-600/50 hover:bg-purple-600/70 text-xs"
              onClick={() => onAllocate(stat, 1)}
              disabled={points <= 0}
            >+</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export const FiveElementsPanel: React.FC<{
  elements: FiveElements;
  onBalance: () => void;
}> = ({ elements, onBalance }) => {
  const elementColors: Record<string, string> = {
    metal: '#fbbf24',
    wood: '#22c55e',
    water: '#3b82f6',
    fire: '#ef4444',
    earth: '#a78bfa'
  };

  const elementIcons: Record<string, string> = {
    metal: '金',
    wood: '木',
    water: '水',
    fire: '火',
    earth: '土'
  };

  return (
    <div className="space-y-3">
      <h3 className="font-bold text-sm text-gray-300 mb-2">五行属性</h3>
      
      <div className="grid grid-cols-5 gap-2">
        {(Object.entries(elements) as [keyof FiveElements, number][]).filter(([k]) => k !== 'balance').map(([element, value]) => (
          <div key={element} className="text-center">
            <div className="w-12 h-12 mx-auto rounded-full flex items-center justify-center text-lg font-bold"
              style={{ backgroundColor: elementColors[element] + '30', color: elementColors[element] }}>
              {elementIcons[element]}
            </div>
            <div className="text-xs mt-1" style={{ color: elementColors[element] }}>{value}</div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-400">五行平衡度</span>
        <div className="flex-1 h-3 bg-gray-800 rounded overflow-hidden">
          <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500" style={{ width: `${elements.balance}%` }} />
        </div>
        <span className="text-xs text-gray-400">{elements.balance}%</span>
      </div>

      <button
        className="w-full py-2 rounded bg-purple-600/50 hover:bg-purple-600/70 text-white text-sm"
        onClick={onBalance}
      >
        调和五行
      </button>
    </div>
  );
};

export const TitlePanel: React.FC<{
  ownedTitles: string[];
  currentTitle: string | null;
  allTitles: Title[];
  onEquip: (titleId: string) => void;
}> = ({ ownedTitles, currentTitle, allTitles, onEquip }) => {
  const gradeColors: Record<string, string> = {
    common: '#9ca3af',
    rare: '#4ade80',
    epic: '#60a5fa',
    legendary: '#fbbf24',
    mythic: '#a855f7'
  };

  const ownedTitleData = allTitles.filter(t => ownedTitles.includes(t.id));

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-bold text-sm text-gray-300">称号系统</h3>
        <span className="text-xs text-gray-400">已获得: {ownedTitles.length}/{allTitles.length}</span>
      </div>

      {currentTitle && (
        <div className="p-3 rounded bg-gradient-to-r from-purple-900/30 to-blue-900/30 border border-purple-500/30">
          <div className="text-xs text-gray-400 mb-1">当前称号</div>
          <div className="font-bold" style={{ color: gradeColors[allTitles.find(t => t.id === currentTitle)?.grade || 'common'] }}>
            {allTitles.find(t => t.id === currentTitle)?.icon} {allTitles.find(t => t.id === currentTitle)?.nameCn}
          </div>
        </div>
      )}

      <div className="space-y-2 max-h-60 overflow-y-auto">
        {ownedTitleData.map(title => (
          <div
            key={title.id}
            className={`p-2 rounded border cursor-pointer transition-all ${
              currentTitle === title.id
                ? 'bg-purple-900/30 border-purple-500'
                : 'bg-gray-800/50 border-gray-600 hover:border-purple-500/50'
            }`}
            onClick={() => onEquip(title.id)}
          >
            <div className="flex items-center justify-between">
              <span className="font-bold" style={{ color: gradeColors[title.grade] }}>
                {title.icon} {title.nameCn}
              </span>
              <span className="text-xs text-gray-400">{title.type}</span>
            </div>
            <p className="text-xs text-gray-400 mt-1">{title.description}</p>
            <div className="flex gap-2 mt-1">
              {title.effects.map((e, i) => (
                <span key={i} className="text-xs text-green-400">+{e.bonus} {e.stat}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const ReputationPanel: React.FC<{
  reputations: Reputation[];
}> = ({ reputations }) => {
  return (
    <div className="space-y-3">
      <h3 className="font-bold text-sm text-gray-300 mb-2">声望系统</h3>
      
      {reputations.map(rep => {
        const progress = (rep.points % 1000) / 1000 * 100;
        return (
          <div key={rep.factionId} className="p-3 rounded bg-gray-800/50 border border-gray-700">
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-white">{rep.factionName}</span>
              <span className="text-xs text-yellow-400">{rep.title}</span>
            </div>
            <div className="flex items-center gap-2 mb-1">
              <div className="flex-1 h-2 bg-gray-700 rounded overflow-hidden">
                <div className="h-full bg-gradient-to-r from-yellow-500 to-orange-500" style={{ width: `${progress}%` }} />
              </div>
              <span className="text-xs text-gray-400">Lv.{rep.level}</span>
            </div>
            <div className="flex gap-1 flex-wrap">
              {rep.benefits.map((b, i) => (
                <span key={i} className="text-xs px-1 py-0.5 rounded bg-gray-700 text-green-400">{b}</span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const BranchStoryPanel: React.FC<{
  stories: BranchStory[];
  completedStories: string[];
  playerData: {
    karma: number;
    relationships: { [npcId: string]: number };
    items: string[];
  };
  onStartStory: (storyId: string, branchId: string) => void;
}> = ({ stories, completedStories, playerData, onStartStory }) => {
  const [selectedStory, setSelectedStory] = useState<BranchStory | null>(null);

  const checkCondition = (condition: BranchStory['branches'][0]['condition']) => {
    if (condition.karma && playerData.karma < condition.karma) return false;
    if (condition.relationship) {
      for (const [npc, value] of Object.entries(condition.relationship)) {
        if ((playerData.relationships[npc] || 0) < value) return false;
      }
    }
    if (condition.items) {
      for (const item of condition.items) {
        if (!playerData.items.includes(item)) return false;
      }
    }
    return true;
  };

  return (
    <div className="space-y-3">
      <h3 className="font-bold text-sm text-gray-300 mb-2">分支剧情</h3>
      
      {!selectedStory ? (
        stories.map(story => {
          const isCompleted = completedStories.includes(story.id);
          return (
            <div
              key={story.id}
              className={`p-3 rounded border cursor-pointer transition-all ${
                isCompleted
                  ? 'bg-gray-900/50 border-gray-800 opacity-50'
                  : 'bg-gray-800/50 border-gray-600 hover:border-purple-500/50'
              }`}
              onClick={() => !isCompleted && setSelectedStory(story)}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-white">{story.nameCn}</span>
                {isCompleted && <span className="text-xs text-green-400">✓ 已完成</span>}
              </div>
              <p className="text-xs text-gray-400 mt-1">{story.description}</p>
            </div>
          );
        })
      ) : (
        <div>
          <button
            className="text-xs text-gray-400 mb-2 hover:text-gray-300"
            onClick={() => setSelectedStory(null)}
          >
            ← 返回
          </button>
          <h4 className="font-bold text-white mb-2">{selectedStory.nameCn}</h4>
          <p className="text-xs text-gray-400 mb-3">{selectedStory.description}</p>
          
          <div className="space-y-2">
            {selectedStory.branches.map(branch => {
              const canAccess = checkCondition(branch.condition);
              return (
                <div
                  key={branch.id}
                  className={`p-3 rounded border ${
                    canAccess
                      ? 'bg-gray-800/50 border-gray-600 cursor-pointer hover:border-purple-500/50'
                      : 'bg-gray-900/50 border-gray-800 opacity-50'
                  }`}
                  onClick={() => canAccess && onStartStory(selectedStory.id, branch.id)}
                >
                  <div className="font-bold text-white">{branch.name}</div>
                  <div className="text-xs text-gray-400 mt-1">
                    结局类型: <span className={
                      branch.ending.type === 'good' ? 'text-green-400' :
                      branch.ending.type === 'bad' ? 'text-red-400' :
                      branch.ending.type === 'secret' ? 'text-purple-400' : 'text-yellow-400'
                    }>
                      {branch.ending.type === 'good' ? '好结局' :
                       branch.ending.type === 'bad' ? '坏结局' :
                       branch.ending.type === 'secret' ? '隐藏结局' : '普通结局'}
                    </span>
                  </div>
                  {!canAccess && (
                    <div className="text-xs text-red-400 mt-1">条件未满足</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export const HiddenQuestPanel: React.FC<{
  activeHiddenQuest: HiddenQuest | null;
  discoveredQuests: string[];
  onProgress: (questId: string, stepId: string) => void;
}> = ({ activeHiddenQuest, discoveredQuests, onProgress: _onProgress }) => {
  if (!activeHiddenQuest) {
    return (
      <div className="text-center text-gray-400 py-8">
        <p className="text-sm">探索世界，发现隐藏任务...</p>
        <p className="text-xs mt-2">已发现: {discoveredQuests.length} 个隐藏任务</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="p-3 rounded bg-gradient-to-r from-purple-900/30 to-blue-900/30 border border-purple-500/30">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-bold text-lg text-purple-300">{activeHiddenQuest.nameCn}</h3>
          <span className="text-xs text-purple-400">
            {activeHiddenQuest.type === 'exploration' ? '探索' :
             activeHiddenQuest.type === 'secret_boss' ? '秘境' :
             activeHiddenQuest.type === 'chain' ? '连锁' : '限时'}
          </span>
        </div>
        
        {activeHiddenQuest.timeLimit && (
          <div className="text-xs text-red-400 mb-2">
            剩余时间: {Math.floor(activeHiddenQuest.timeLimit / 60)}分钟
          </div>
        )}

        <div className="space-y-2">
          {activeHiddenQuest.steps.map((step, index) => (
            <div key={step.id} className="p-2 rounded bg-gray-800/50 border border-gray-700">
              <div className="text-xs text-gray-400 mb-1">步骤 {index + 1}</div>
              <div className="text-sm text-white">{step.description}</div>
              <div className="text-xs text-yellow-400 mt-1">目标: {step.objective}</div>
              <div className="flex gap-1 mt-1 flex-wrap">
                {step.hints.map((hint, i) => (
                  <span key={i} className="text-xs px-1 py-0.5 rounded bg-gray-700 text-gray-400">提示: {hint}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const GiftPanel: React.FC<{
  targetNpc: string;
  gifts: GiftItem[];
  inventory: { [itemId: string]: number };
  onGift: (itemId: string) => void;
}> = ({ targetNpc, gifts, inventory, onGift }) => {
  const rarityColors: Record<string, string> = {
    common: '#9ca3af',
    rare: '#4ade80',
    epic: '#60a5fa',
    legendary: '#fbbf24'
  };

  return (
    <div className="space-y-3">
      <h3 className="font-bold text-sm text-gray-300 mb-2">送礼</h3>
      
      <div className="grid grid-cols-2 gap-2">
        {gifts.filter(g => (inventory[g.id] || 0) > 0).map(gift => {
          const isPreferred = gift.preferredBy.includes(targetNpc);
          return (
            <div
              key={gift.id}
              className={`p-2 rounded border cursor-pointer transition-all ${
                isPreferred
                  ? 'bg-pink-900/30 border-pink-500/50'
                  : 'bg-gray-800/50 border-gray-600 hover:border-purple-500/50'
              }`}
              onClick={() => onGift(gift.id)}
            >
              <div className="font-bold text-sm" style={{ color: rarityColors[gift.rarity] }}>
                {gift.nameCn}
              </div>
              <div className="text-xs text-gray-400">数量: {inventory[gift.id] || 0}</div>
              <div className="text-xs mt-1">
                好感度: <span className={isPreferred ? 'text-pink-400' : 'text-green-400'}>
                  +{isPreferred ? gift.affectionBonus * 2 : gift.affectionBonus}
                </span>
              </div>
              {isPreferred && (
                <div className="text-xs text-pink-400 mt-1">♥ 喜好物品</div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const RelationshipPanel: React.FC<{
  relationships: { [npcId: string]: number };
  npcData: { id: string; name: string; nameCn: string; title: string }[];
  onInteract: (npcId: string) => void;
}> = ({ relationships, npcData, onInteract }) => {
  const getRelationshipLevel = (value: number) => {
    if (value >= 100) return { label: '挚友', color: '#a855f7' };
    if (value >= 80) return { label: '亲密', color: '#f87171' };
    if (value >= 60) return { label: '友好', color: '#fbbf24' };
    if (value >= 40) return { label: '熟悉', color: '#4ade80' };
    if (value >= 20) return { label: '认识', color: '#60a5fa' };
    return { label: '陌生', color: '#9ca3af' };
  };

  return (
    <div className="space-y-2">
      <h3 className="font-bold text-sm text-gray-300 mb-2">人际关系</h3>
      
      {npcData.map(npc => {
        const value = relationships[npc.id] || 0;
        const level = getRelationshipLevel(value);
        return (
          <div
            key={npc.id}
            className="p-2 rounded bg-gray-800/50 border border-gray-700 cursor-pointer hover:border-purple-500/50"
            onClick={() => onInteract(npc.id)}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-sm text-white">{npc.nameCn}</span>
              <span className="text-xs" style={{ color: level.color }}>{level.label}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-2 bg-gray-700 rounded overflow-hidden">
                <div className="h-full transition-all" style={{ width: `${value}%`, backgroundColor: level.color }} />
              </div>
              <span className="text-xs text-gray-400">{value}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default {
  SpiritRootPanel,
  TribulationPanel,
  AptitudePanel,
  FiveElementsPanel,
  TitlePanel,
  ReputationPanel,
  BranchStoryPanel,
  HiddenQuestPanel,
  GiftPanel,
  RelationshipPanel,
  SPIRIT_ROOTS,
  HEAVENLY_TRIBULATIONS,
  TITLES,
  BRANCH_STORIES,
  HIDDEN_QUESTS,
  GIFT_ITEMS
};
