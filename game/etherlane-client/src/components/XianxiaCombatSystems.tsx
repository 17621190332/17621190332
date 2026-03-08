import React, { useState } from 'react';

export interface Skill {
  id: string;
  name: string;
  nameCn: string;
  type: 'attack' | 'defense' | 'support' | 'passive' | 'ultimate';
  element: 'metal' | 'wood' | 'water' | 'fire' | 'earth' | 'thunder' | 'wind' | 'ice' | 'light' | 'dark' | 'chaos' | 'neutral';
  grade: 'mortal' | 'spiritual' | 'heavenly' | 'immortal' | 'chaos';
  level: number;
  maxLevel: number;
  cooldown: number;
  mpCost: number;
  hpCost: number;
  damage: number;
  healing: number;
  effects: {
    type: string;
    value: number;
    duration: number;
    chance: number;
  }[];
  requirements: {
    level?: number;
    realm?: string;
    preSkill?: string;
  };
  upgradeCost: {
    gold: number;
    items: string[];
  };
  description: string;
  icon: string;
}

export interface SkillTree {
  id: string;
  name: string;
  nameCn: string;
  branches: {
    id: string;
    name: string;
    nameCn: string;
    skills: string[];
    position: { x: number; y: number };
  }[];
  connections: {
    from: string;
    to: string;
  }[];
}

export interface Talent {
  id: string;
  name: string;
  nameCn: string;
  type: 'combat' | 'cultivation' | 'social' | 'exploration' | 'special';
  grade: 'common' | 'rare' | 'epic' | 'legendary' | 'mythic';
  level: number;
  maxLevel: number;
  effects: {
    type: string;
    value: number;
    perLevel: number;
  }[];
  requirements: {
    level?: number;
    realm?: string;
    preTalent?: string;
    points: number;
  };
  description: string;
  icon: string;
}

export interface TalentTree {
  id: string;
  name: string;
  nameCn: string;
  branches: {
    id: string;
    name: string;
    nameCn: string;
    description: string;
    talents: string[];
    position: { x: number; y: number };
  }[];
  connections: {
    from: string;
    to: string;
  }[];
}

export interface Dungeon {
  id: string;
  name: string;
  nameCn: string;
  type: 'normal' | 'elite' | 'boss' | 'raid' | 'challenge' | 'endless';
  difficulty: number;
  levelRequirement: number;
  realmRequirement: string;
  maxPlayers: number;
  dailyLimit: number;
  weeklyLimit: number;
  duration: number;
  floors: DungeonFloor[];
  rewards: {
    firstClear: {
      exp: number;
      gold: number;
      items: string[];
      titles: string[];
    };
    normal: {
      exp: number;
      gold: number;
      items: string[];
    };
  };
  requirements: {
    items?: string[];
    quests?: string[];
    reputation?: { [faction: string]: number };
  };
  description: string;
}

export interface DungeonFloor {
  id: string;
  name: string;
  description: string;
  enemies: {
    id: string;
    name: string;
    level: number;
    hp: number;
    attack: number;
    defense: number;
    skills: string[];
    drops: string[];
  }[];
  boss: {
    id: string;
    name: string;
    level: number;
    hp: number;
    attack: number;
    defense: number;
    skills: string[];
    phases: {
      hpThreshold: number;
      skills: string[];
      mechanics: string[];
    }[];
    drops: string[];
  } | null;
  puzzles: {
    id: string;
    type: string;
    description: string;
    solution: string;
    rewards: string[];
  }[];
  treasures: {
    id: string;
    name: string;
    items: string[];
    locked: boolean;
    key?: string;
  }[];
}

export interface Arena {
  id: string;
  name: string;
  nameCn: string;
  type: '1v1' | '3v3' | '5v5' | 'battle_royale' | 'capture_flag' | 'king_hill';
  levelRequirement: number;
  realmRequirement: string;
  season: number;
  rating: {
    bronze: number;
    silver: number;
    gold: number;
    platinum: number;
    diamond: number;
    master: number;
    grandmaster: number;
  };
  rewards: {
    daily: {
      exp: number;
      gold: number;
      points: number;
    };
    weekly: {
      exp: number;
      gold: number;
      items: string[];
      titles: string[];
    };
    seasonal: {
      exp: number;
      gold: number;
      items: string[];
      titles: string[];
      mounts: string[];
    };
  };
  rules: string[];
  description: string;
}

export interface ArenaMatch {
  id: string;
  arenaId: string;
  type: string;
  startTime: number;
  endTime: number | null;
  participants: {
    id: string;
    name: string;
    team: number;
    rating: number;
    kills: number;
    deaths: number;
    damage: number;
    healing: number;
  }[];
  result: 'win' | 'loss' | 'draw' | null;
  mvp: string | null;
}

export interface Ranking {
  id: string;
  name: string;
  nameCn: string;
  type: 'power' | 'level' | 'arena' | 'wealth' | 'reputation' | 'guild';
  entries: {
    rank: number;
    playerId: string;
    playerName: string;
    value: number;
    title: string;
    updateTime: number;
  }[];
  rewards: {
    top1: { exp: number; gold: number; items: string[]; titles: string[] };
    top10: { exp: number; gold: number; items: string[]; titles: string[] };
    top100: { exp: number; gold: number; items: string[] };
  };
  resetTime: 'daily' | 'weekly' | 'monthly' | 'seasonal';
}

export const DEFAULT_SKILLS: Skill[] = [
  {
    id: 'skill_sword_slash',
    name: 'Sword Slash',
    nameCn: '剑气斩',
    type: 'attack',
    element: 'neutral',
    grade: 'mortal',
    level: 1,
    maxLevel: 20,
    cooldown: 3,
    mpCost: 10,
    hpCost: 0,
    damage: 100,
    healing: 0,
    effects: [],
    requirements: { level: 1 },
    upgradeCost: { gold: 100, items: ['剑谱残页'] },
    description: '基础剑法，释放剑气攻击敌人',
    icon: '⚔️'
  },
  {
    id: 'skill_thunder_strike',
    name: 'Thunder Strike',
    nameCn: '雷霆一击',
    type: 'attack',
    element: 'thunder',
    grade: 'spiritual',
    level: 1,
    maxLevel: 30,
    cooldown: 8,
    mpCost: 50,
    hpCost: 0,
    damage: 500,
    healing: 0,
    effects: [{ type: 'stun', value: 1, duration: 2, chance: 30 }],
    requirements: { level: 20, realm: 'foundation' },
    upgradeCost: { gold: 500, items: ['雷灵石', '剑谱残页'] },
    description: '召唤雷霆之力，对敌人造成雷属性伤害并有几率眩晕',
    icon: '⚡'
  },
  {
    id: 'skill_ice_shield',
    name: 'Ice Shield',
    nameCn: '冰盾术',
    type: 'defense',
    element: 'ice',
    grade: 'spiritual',
    level: 1,
    maxLevel: 30,
    cooldown: 15,
    mpCost: 30,
    hpCost: 0,
    damage: 0,
    healing: 0,
    effects: [{ type: 'shield', value: 200, duration: 10, chance: 100 }, { type: 'slow', value: 30, duration: 5, chance: 50 }],
    requirements: { level: 15 },
    upgradeCost: { gold: 300, items: ['冰晶'] },
    description: '召唤冰盾保护自己，并减速攻击者',
    icon: '🛡️'
  },
  {
    id: 'skill_healing_light',
    name: 'Healing Light',
    nameCn: '治愈之光',
    type: 'support',
    element: 'light',
    grade: 'spiritual',
    level: 1,
    maxLevel: 30,
    cooldown: 10,
    mpCost: 40,
    hpCost: 0,
    damage: 0,
    healing: 150,
    effects: [{ type: 'hot', value: 20, duration: 5, chance: 100 }],
    requirements: { level: 10 },
    upgradeCost: { gold: 400, items: ['灵草', '光晶'] },
    description: '释放治愈之光，恢复自身和队友生命值',
    icon: '💚'
  },
  {
    id: 'skill_sword_intent',
    name: 'Sword Intent',
    nameCn: '剑意',
    type: 'passive',
    element: 'neutral',
    grade: 'heavenly',
    level: 1,
    maxLevel: 50,
    cooldown: 0,
    mpCost: 0,
    hpCost: 0,
    damage: 0,
    healing: 0,
    effects: [{ type: 'sword_damage', value: 10, duration: 0, chance: 100 }, { type: 'crit_rate', value: 5, duration: 0, chance: 100 }],
    requirements: { level: 50, realm: 'golden_core', preSkill: 'skill_sword_slash' },
    upgradeCost: { gold: 1000, items: ['剑意石', '天精'] },
    description: '领悟剑意，永久提升剑类技能伤害和暴击率',
    icon: '🗡️'
  },
  {
    id: 'skill_chaos_burst',
    name: 'Chaos Burst',
    nameCn: '混沌爆发',
    type: 'ultimate',
    element: 'chaos',
    grade: 'chaos',
    level: 1,
    maxLevel: 100,
    cooldown: 60,
    mpCost: 200,
    hpCost: 100,
    damage: 2000,
    healing: 0,
    effects: [
      { type: 'all_damage', value: 50, duration: 10, chance: 100 },
      { type: 'chaos', value: 1, duration: 5, chance: 100 }
    ],
    requirements: { level: 100, realm: 'nascent_soul' },
    upgradeCost: { gold: 10000, items: ['混沌之精', '虚空碎片', '本源之力'] },
    description: '释放混沌之力，造成巨大伤害并进入混沌状态',
    icon: '🌀'
  }
];

export const DEFAULT_TALENTS: Talent[] = [
  {
    id: 'talent_sword_mastery',
    name: 'Sword Mastery',
    nameCn: '剑道精通',
    type: 'combat',
    grade: 'rare',
    level: 0,
    maxLevel: 10,
    effects: [{ type: 'sword_damage', value: 5, perLevel: 2 }],
    requirements: { level: 10, points: 1 },
    description: '提升剑类武器伤害',
    icon: '⚔️'
  },
  {
    id: 'talent_vitality',
    name: 'Vitality',
    nameCn: '生命强化',
    type: 'combat',
    grade: 'common',
    level: 0,
    maxLevel: 20,
    effects: [{ type: 'max_hp', value: 50, perLevel: 10 }],
    requirements: { level: 1, points: 1 },
    description: '提升最大生命值',
    icon: '❤️'
  },
  {
    id: 'talent_meditation',
    name: 'Meditation',
    nameCn: '冥想',
    type: 'cultivation',
    grade: 'rare',
    level: 0,
    maxLevel: 10,
    effects: [{ type: 'mp_regen', value: 1, perLevel: 0.5 }, { type: 'cultivation_speed', value: 2, perLevel: 1 }],
    requirements: { level: 20, points: 2 },
    description: '提升法力恢复和修炼速度',
    icon: '🧘'
  },
  {
    id: 'talent_treasure_hunter',
    name: 'Treasure Hunter',
    nameCn: '寻宝者',
    type: 'exploration',
    grade: 'epic',
    level: 0,
    maxLevel: 5,
    effects: [{ type: 'drop_rate', value: 5, perLevel: 3 }, { type: 'gold_bonus', value: 5, perLevel: 2 }],
    requirements: { level: 30, points: 3 },
    description: '提升物品掉落率和金币获取',
    icon: '💎'
  },
  {
    id: 'talent_charisma',
    name: 'Charisma',
    nameCn: '魅力',
    type: 'social',
    grade: 'rare',
    level: 0,
    maxLevel: 10,
    effects: [{ type: 'reputation_bonus', value: 5, perLevel: 2 }, { type: 'shop_discount', value: 2, perLevel: 1 }],
    requirements: { level: 15, points: 2 },
    description: '提升声望获取和商店折扣',
    icon: '✨'
  },
  {
    id: 'talent_heavenly_body',
    name: 'Heavenly Body',
    nameCn: '天道之体',
    type: 'special',
    grade: 'mythic',
    level: 0,
    maxLevel: 5,
    effects: [
      { type: 'all_stats', value: 5, perLevel: 3 },
      { type: 'breakthrough_rate', value: 10, perLevel: 5 },
      { type: 'tribulation_resist', value: 5, perLevel: 3 }
    ],
    requirements: { level: 80, realm: 'nascent_soul', points: 5 },
    description: '天道眷顾，全面提升属性和突破成功率',
    icon: '🌟'
  }
];

export const DEFAULT_DUNGEONS: Dungeon[] = [
  {
    id: 'dungeon_spirit_cave',
    name: 'Spirit Cave',
    nameCn: '灵气洞',
    type: 'normal',
    difficulty: 1,
    levelRequirement: 5,
    realmRequirement: 'qi_refining',
    maxPlayers: 5,
    dailyLimit: 3,
    weeklyLimit: 0,
    duration: 1800,
    floors: [
      {
        id: 'f1',
        name: '入口',
        description: '灵气洞入口',
        enemies: [
          { id: 'e1', name: '灵猴', level: 5, hp: 200, attack: 20, defense: 10, skills: ['抓击'], drops: ['灵草'] },
          { id: 'e2', name: '蝙蝠', level: 5, hp: 150, attack: 25, defense: 5, skills: ['吸血'], drops: ['蝙蝠翅膀'] }
        ],
        boss: null,
        puzzles: [],
        treasures: [{ id: 't1', name: '普通宝箱', items: ['灵石', '疗伤丹'], locked: false }]
      },
      {
        id: 'f2',
        name: '深处',
        description: '灵气洞深处',
        enemies: [
          { id: 'e3', name: '灵蛇', level: 6, hp: 300, attack: 30, defense: 15, skills: ['毒咬'], drops: ['蛇胆'] }
        ],
        boss: {
          id: 'boss1',
          name: '灵气守护者',
          level: 8,
          hp: 1000,
          attack: 50,
          defense: 30,
          skills: ['灵气波', '护盾'],
          phases: [
            { hpThreshold: 50, skills: ['狂暴'], mechanics: ['召唤小怪'] }
          ],
          drops: ['灵气结晶', '筑基丹']
        },
        puzzles: [],
        treasures: [{ id: 't2', name: '精英宝箱', items: ['灵器碎片', '筑基丹'], locked: false }]
      }
    ],
    rewards: {
      firstClear: { exp: 2000, gold: 500, items: ['灵气结晶'], titles: ['灵气洞征服者'] },
      normal: { exp: 500, gold: 100, items: ['灵石'] }
    },
    requirements: {},
    description: '充满灵气的洞穴，适合新手修炼'
  },
  {
    id: 'dungeon_dragon_tomb',
    name: 'Dragon Tomb',
    nameCn: '真龙墓',
    type: 'raid',
    difficulty: 5,
    levelRequirement: 50,
    realmRequirement: 'golden_core',
    maxPlayers: 20,
    dailyLimit: 0,
    weeklyLimit: 2,
    duration: 7200,
    floors: [
      {
        id: 'f1',
        name: '龙墓入口',
        description: '古老的龙墓入口',
        enemies: [
          { id: 'e1', name: '龙魂', level: 50, hp: 5000, attack: 200, defense: 100, skills: ['龙息'], drops: ['龙鳞碎片'] },
          { id: 'e2', name: '骨龙', level: 52, hp: 8000, attack: 300, defense: 150, skills: ['骨刺'], drops: ['龙骨'] }
        ],
        boss: null,
        puzzles: [{ id: 'p1', type: 'sequence', description: '按正确顺序激活龙纹', solution: '金木水火土', rewards: ['龙族遗物'] }],
        treasures: []
      },
      {
        id: 'f2',
        name: '龙帝陵寝',
        description: '龙帝长眠之地',
        enemies: [],
        boss: {
          id: 'boss_dragon',
          name: '龙帝之魂',
          level: 60,
          hp: 100000,
          attack: 1000,
          defense: 500,
          skills: ['龙息', '龙爪', '龙威', '真龙形态'],
          phases: [
            { hpThreshold: 75, skills: ['龙息加强'], mechanics: ['召唤龙魂'] },
            { hpThreshold: 50, skills: ['真龙形态'], mechanics: ['全屏AOE', '无敌护盾'] },
            { hpThreshold: 25, skills: ['龙帝之怒'], mechanics: ['狂暴', '召唤幼龙'] }
          ],
          drops: ['龙珠', '真龙之血', '龙帝传承', '龙骨剑']
        },
        puzzles: [],
        treasures: [{ id: 't1', name: '龙帝宝库', items: ['龙族神器碎片', '龙珠', '真龙之血'], locked: true, key: '龙帝钥匙' }]
      }
    ],
    rewards: {
      firstClear: { exp: 100000, gold: 50000, items: ['龙帝传承'], titles: ['屠龙者'] },
      normal: { exp: 20000, gold: 10000, items: ['龙鳞', '龙骨'] }
    },
    requirements: { quests: ['龙墓钥匙'], reputation: { '修仙界': 500 } },
    description: '传说中真龙的墓地，蕴含无上传承'
  }
];

export const DEFAULT_ARENAS: Arena[] = [
  {
    id: 'arena_1v1',
    name: 'Solo Arena',
    nameCn: '单人竞技场',
    type: '1v1',
    levelRequirement: 10,
    realmRequirement: 'qi_refining',
    season: 1,
    rating: { bronze: 0, silver: 1400, gold: 1600, platinum: 1800, diamond: 2000, master: 2200, grandmaster: 2400 },
    rewards: {
      daily: { exp: 500, gold: 200, points: 10 },
      weekly: { exp: 3000, gold: 1000, items: ['竞技场宝箱'], titles: [] },
      seasonal: { exp: 50000, gold: 20000, items: ['传说装备箱'], titles: ['竞技场冠军'], mounts: ['战马'] }
    },
    rules: ['禁止使用消耗品', '比赛时间5分钟', '超时按伤害判定'],
    description: '1v1竞技场，证明你的实力'
  },
  {
    id: 'arena_3v3',
    name: 'Team Arena',
    nameCn: '团队竞技场',
    type: '3v3',
    levelRequirement: 30,
    realmRequirement: 'foundation',
    season: 1,
    rating: { bronze: 0, silver: 1400, gold: 1600, platinum: 1800, diamond: 2000, master: 2200, grandmaster: 2400 },
    rewards: {
      daily: { exp: 800, gold: 300, points: 15 },
      weekly: { exp: 5000, gold: 2000, items: ['团队宝箱'], titles: [] },
      seasonal: { exp: 80000, gold: 30000, items: ['史诗装备箱'], titles: ['团队冠军'], mounts: ['飞剑'] }
    },
    rules: ['3人组队', '禁止重复职业', '比赛时间8分钟'],
    description: '3v3团队竞技场，考验团队配合'
  },
  {
    id: 'arena_battle_royale',
    name: 'Battle Royale',
    nameCn: '大逃杀',
    type: 'battle_royale',
    levelRequirement: 50,
    realmRequirement: 'golden_core',
    season: 1,
    rating: { bronze: 0, silver: 1400, gold: 1600, platinum: 1800, diamond: 2000, master: 2200, grandmaster: 2400 },
    rewards: {
      daily: { exp: 1000, gold: 500, points: 20 },
      weekly: { exp: 8000, gold: 5000, items: ['生存宝箱'], titles: [] },
      seasonal: { exp: 150000, gold: 100000, items: ['神话装备箱'], titles: ['生存之王'], mounts: ['神兽'] }
    },
    rules: ['100人混战', '安全区逐渐缩小', '最后存活者获胜'],
    description: '百人混战，最后存活者获胜'
  }
];

export const SkillPanel: React.FC<{
  skills: Skill[];
  equippedSkills: string[];
  maxEquipped: number;
  onEquip: (skillId: string) => void;
  onUnequip: (skillId: string) => void;
  onUpgrade: (skillId: string) => void;
}> = ({ skills, equippedSkills, maxEquipped, onEquip, onUnequip, onUpgrade }) => {
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const [filter, setFilter] = useState<'all' | 'attack' | 'defense' | 'support' | 'passive' | 'ultimate'>('all');

  const typeColors: Record<string, string> = {
    attack: '#f87171',
    defense: '#60a5fa',
    support: '#4ade80',
    passive: '#fbbf24',
    ultimate: '#a855f7'
  };

  const gradeColors: Record<string, string> = {
    mortal: '#9ca3af',
    spiritual: '#4ade80',
    heavenly: '#60a5fa',
    immortal: '#fbbf24',
    chaos: '#a855f7'
  };

  const filteredSkills = filter === 'all' ? skills : skills.filter(s => s.type === filter);

  return (
    <div className="flex gap-4">
      <div className="w-1/3">
        <div className="flex gap-1 mb-2 flex-wrap">
          {(['all', 'attack', 'defense', 'support', 'passive', 'ultimate'] as const).map(t => (
            <button
              key={t}
              className={`text-xs px-2 py-1 rounded ${filter === t ? 'bg-purple-600' : 'bg-gray-700'}`}
              onClick={() => setFilter(t)}
            >
              {t === 'all' ? '全部' : t === 'attack' ? '攻击' : t === 'defense' ? '防御' : t === 'support' ? '辅助' : t === 'passive' ? '被动' : '终极'}
            </button>
          ))}
        </div>
        
        <div className="text-xs text-gray-400 mb-2">已装备: {equippedSkills.length}/{maxEquipped}</div>
        
        <div className="space-y-1 max-h-96 overflow-y-auto">
          {filteredSkills.map(skill => {
            const isEquipped = equippedSkills.includes(skill.id);
            return (
              <div
                key={skill.id}
                className={`p-2 rounded border cursor-pointer transition-all ${
                  selectedSkill?.id === skill.id
                    ? 'bg-purple-900/30 border-purple-500'
                    : isEquipped
                      ? 'bg-green-900/30 border-green-500'
                      : 'bg-gray-800/50 border-gray-600 hover:border-purple-500/50'
                }`}
                onClick={() => setSelectedSkill(skill)}
              >
                <div className="flex items-center justify-between">
                  <span className="text-lg mr-2">{skill.icon}</span>
                  <span className="font-bold text-sm flex-1" style={{ color: gradeColors[skill.grade] }}>
                    {skill.nameCn}
                  </span>
                  <span className="text-xs text-gray-400">Lv.{skill.level}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex-1 p-3 rounded bg-gray-800/50 border border-gray-700">
        {selectedSkill ? (
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-3xl">{selectedSkill.icon}</span>
              <div>
                <h4 className="font-bold text-lg" style={{ color: gradeColors[selectedSkill.grade] }}>
                  {selectedSkill.nameCn}
                </h4>
                <div className="flex gap-2">
                  <span className="text-xs px-2 py-0.5 rounded" style={{ backgroundColor: typeColors[selectedSkill.type] + '30', color: typeColors[selectedSkill.type] }}>
                    {selectedSkill.type === 'attack' ? '攻击' : selectedSkill.type === 'defense' ? '防御' : selectedSkill.type === 'support' ? '辅助' : selectedSkill.type === 'passive' ? '被动' : '终极'}
                  </span>
                  <span className="text-xs text-gray-400">Lv.{selectedSkill.level}/{selectedSkill.maxLevel}</span>
                </div>
              </div>
            </div>
            
            <p className="text-sm text-gray-400 mb-3">{selectedSkill.description}</p>
            
            <div className="grid grid-cols-2 gap-2 mb-3">
              {selectedSkill.damage > 0 && (
                <div className="p-2 rounded bg-gray-900/50">
                  <div className="text-xs text-gray-400">伤害</div>
                  <div className="text-sm text-red-400">{selectedSkill.damage}</div>
                </div>
              )}
              {selectedSkill.healing > 0 && (
                <div className="p-2 rounded bg-gray-900/50">
                  <div className="text-xs text-gray-400">治疗</div>
                  <div className="text-sm text-green-400">{selectedSkill.healing}</div>
                </div>
              )}
              {selectedSkill.cooldown > 0 && (
                <div className="p-2 rounded bg-gray-900/50">
                  <div className="text-xs text-gray-400">冷却</div>
                  <div className="text-sm text-blue-400">{selectedSkill.cooldown}秒</div>
                </div>
              )}
              {selectedSkill.mpCost > 0 && (
                <div className="p-2 rounded bg-gray-900/50">
                  <div className="text-xs text-gray-400">法力消耗</div>
                  <div className="text-sm text-blue-400">{selectedSkill.mpCost}</div>
                </div>
              )}
            </div>
            
            {selectedSkill.effects.length > 0 && (
              <div className="mb-3">
                <div className="text-xs text-gray-400 mb-1">效果</div>
                <div className="space-y-1">
                  {selectedSkill.effects.map((effect, i) => (
                    <div key={i} className="text-xs p-1 rounded bg-gray-700/50">
                      <span className="text-yellow-400">{effect.type}</span>
                      <span className="text-green-400 ml-2">+{effect.value}</span>
                      {effect.duration > 0 && <span className="text-gray-400 ml-2">({effect.duration}秒)</span>}
                      <span className="text-purple-400 ml-2">{effect.chance}%</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            <div className="flex gap-2">
              {equippedSkills.includes(selectedSkill.id) ? (
                <button className="flex-1 py-2 rounded bg-red-600/50 hover:bg-red-600/70 text-white" onClick={() => onUnequip(selectedSkill.id)}>
                  卸下
                </button>
              ) : (
                <button
                  className="flex-1 py-2 rounded bg-green-600/50 hover:bg-green-600/70 text-white disabled:opacity-50"
                  onClick={() => onEquip(selectedSkill.id)}
                  disabled={equippedSkills.length >= maxEquipped && selectedSkill.type !== 'passive'}
                >
                  装备
                </button>
              )}
              <button
                className="flex-1 py-2 rounded bg-purple-600/50 hover:bg-purple-600/70 text-white disabled:opacity-50"
                onClick={() => onUpgrade(selectedSkill.id)}
                disabled={selectedSkill.level >= selectedSkill.maxLevel}
              >
                升级 ({selectedSkill.upgradeCost.gold}金币)
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center text-gray-500 py-8">选择一个技能查看详情</div>
        )}
      </div>
    </div>
  );
};

export const TalentPanel: React.FC<{
  talents: Talent[];
  availablePoints: number;
  onAllocate: (talentId: string) => void;
  onReset: () => void;
}> = ({ talents, availablePoints, onAllocate, onReset }) => {
  const [selectedTalent, setSelectedTalent] = useState<Talent | null>(null);

  const typeColors: Record<string, string> = {
    combat: '#f87171',
    cultivation: '#60a5fa',
    social: '#4ade80',
    exploration: '#fbbf24',
    special: '#a855f7'
  };

  const gradeColors: Record<string, string> = {
    common: '#9ca3af',
    rare: '#4ade80',
    epic: '#60a5fa',
    legendary: '#fbbf24',
    mythic: '#a855f7'
  };

  return (
    <div className="flex gap-4">
      <div className="w-1/3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-gray-400">可用点数: <span className="text-yellow-400">{availablePoints}</span></span>
          <button className="text-xs text-red-400 hover:text-red-300" onClick={onReset}>重置</button>
        </div>
        
        <div className="space-y-1 max-h-96 overflow-y-auto">
          {talents.map(talent => (
            <div
              key={talent.id}
              className={`p-2 rounded border cursor-pointer transition-all ${
                selectedTalent?.id === talent.id
                  ? 'bg-purple-900/30 border-purple-500'
                  : talent.level > 0
                    ? 'bg-green-900/30 border-green-500'
                    : 'bg-gray-800/50 border-gray-600 hover:border-purple-500/50'
              }`}
              onClick={() => setSelectedTalent(talent)}
            >
              <div className="flex items-center justify-between">
                <span className="text-lg mr-2">{talent.icon}</span>
                <span className="font-bold text-sm flex-1" style={{ color: gradeColors[talent.grade] }}>
                  {talent.nameCn}
                </span>
                <span className="text-xs text-gray-400">{talent.level}/{talent.maxLevel}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 p-3 rounded bg-gray-800/50 border border-gray-700">
        {selectedTalent ? (
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-3xl">{selectedTalent.icon}</span>
              <div>
                <h4 className="font-bold text-lg" style={{ color: gradeColors[selectedTalent.grade] }}>
                  {selectedTalent.nameCn}
                </h4>
                <div className="flex gap-2">
                  <span className="text-xs px-2 py-0.5 rounded" style={{ backgroundColor: typeColors[selectedTalent.type] + '30', color: typeColors[selectedTalent.type] }}>
                    {selectedTalent.type === 'combat' ? '战斗' : selectedTalent.type === 'cultivation' ? '修炼' : selectedTalent.type === 'social' ? '社交' : selectedTalent.type === 'exploration' ? '探索' : '特殊'}
                  </span>
                  <span className="text-xs text-gray-400">Lv.{selectedTalent.level}/{selectedTalent.maxLevel}</span>
                </div>
              </div>
            </div>
            
            <p className="text-sm text-gray-400 mb-3">{selectedTalent.description}</p>
            
            <div className="mb-3">
              <div className="text-xs text-gray-400 mb-1">效果</div>
              <div className="space-y-1">
                {selectedTalent.effects.map((effect, i) => (
                  <div key={i} className="text-xs p-2 rounded bg-gray-700/50">
                    <span className="text-yellow-400">{effect.type}</span>
                    <span className="text-green-400 ml-2">
                      +{effect.value + effect.perLevel * selectedTalent.level}
                      {effect.perLevel > 0 && <span className="text-gray-400"> (每级+{effect.perLevel})</span>}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="text-xs text-gray-400 mb-3">
              需要: {selectedTalent.requirements.points}天赋点
              {selectedTalent.requirements.level && ` | 等级${selectedTalent.requirements.level}`}
              {selectedTalent.requirements.realm && ` | ${selectedTalent.requirements.realm}`}
            </div>
            
            <button
              className="w-full py-2 rounded bg-purple-600/50 hover:bg-purple-600/70 text-white disabled:opacity-50"
              onClick={() => onAllocate(selectedTalent.id)}
              disabled={availablePoints < selectedTalent.requirements.points || selectedTalent.level >= selectedTalent.maxLevel}
            >
              {selectedTalent.level >= selectedTalent.maxLevel ? '已满级' : `升级 (${selectedTalent.requirements.points}点)`}
            </button>
          </div>
        ) : (
          <div className="text-center text-gray-500 py-8">选择一个天赋查看详情</div>
        )}
      </div>
    </div>
  );
};

export const DungeonPanel: React.FC<{
  dungeons: Dungeon[];
  playerLevel: number;
  playerRealm: string;
  clearedDungeons: string[];
  onEnter: (dungeonId: string) => void;
  onViewDetails: (dungeonId: string) => void;
}> = ({ dungeons, playerLevel, playerRealm: _playerRealm, clearedDungeons, onEnter, onViewDetails: _onViewDetails }) => {
  const [selectedDungeon, setSelectedDungeon] = useState<Dungeon | null>(null);

  const typeColors: Record<string, string> = {
    normal: '#4ade80',
    elite: '#60a5fa',
    boss: '#f87171',
    raid: '#a855f7',
    challenge: '#fbbf24',
    endless: '#ef4444'
  };

  return (
    <div className="space-y-3">
      {!selectedDungeon ? (
        dungeons.map(dungeon => {
          const canEnter = playerLevel >= dungeon.levelRequirement;
          const isCleared = clearedDungeons.includes(dungeon.id);
          return (
            <div
              key={dungeon.id}
              className={`p-3 rounded border cursor-pointer transition-all ${
                canEnter
                  ? 'bg-gray-800/50 border-gray-600 hover:border-purple-500/50'
                  : 'bg-gray-900/50 border-gray-800 opacity-50'
              }`}
              onClick={() => canEnter && setSelectedDungeon(dungeon)}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-white">{dungeon.nameCn}</span>
                <span className="text-xs px-2 py-1 rounded" style={{ backgroundColor: typeColors[dungeon.type] + '30', color: typeColors[dungeon.type] }}>
                  {dungeon.type === 'normal' ? '普通' : dungeon.type === 'elite' ? '精英' : dungeon.type === 'boss' ? 'BOSS' : dungeon.type === 'raid' ? '团本' : dungeon.type === 'challenge' ? '挑战' : '无尽'}
                </span>
              </div>
              <div className="text-xs text-gray-400">
                难度: {'★'.repeat(dungeon.difficulty)} | 人数: {dungeon.maxPlayers} | Lv.{dungeon.levelRequirement}
              </div>
              {isCleared && <span className="text-xs text-green-400">✓ 已通关</span>}
            </div>
          );
        })
      ) : (
        <div>
          <button className="text-xs text-gray-400 mb-2 hover:text-gray-300" onClick={() => setSelectedDungeon(null)}>
            ← 返回
          </button>
          
          <div className="p-4 rounded bg-gradient-to-r from-purple-900/30 to-blue-900/30 border border-purple-500/30">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-bold text-lg text-purple-300">{selectedDungeon.nameCn}</h4>
              <span className="text-xs text-purple-400">难度: {'★'.repeat(selectedDungeon.difficulty)}</span>
            </div>
            
            <p className="text-xs text-gray-400 mb-3">{selectedDungeon.description}</p>
            
            <div className="grid grid-cols-3 gap-2 mb-3">
              <div className="p-2 rounded bg-gray-800/50 text-center">
                <div className="text-xs text-gray-400">人数上限</div>
                <div className="text-sm text-white">{selectedDungeon.maxPlayers}人</div>
              </div>
              <div className="p-2 rounded bg-gray-800/50 text-center">
                <div className="text-xs text-gray-400">时限</div>
                <div className="text-sm text-white">{selectedDungeon.duration / 60}分钟</div>
              </div>
              <div className="p-2 rounded bg-gray-800/50 text-center">
                <div className="text-xs text-gray-400">层数</div>
                <div className="text-sm text-white">{selectedDungeon.floors.length}层</div>
              </div>
            </div>
            
            <div className="mb-3">
              <div className="text-xs text-gray-400 mb-1">首通奖励</div>
              <div className="text-xs">
                <span className="text-green-400">经验: {selectedDungeon.rewards.firstClear.exp}</span>
                <span className="text-yellow-400 ml-2">金币: {selectedDungeon.rewards.firstClear.gold}</span>
              </div>
              {selectedDungeon.rewards.firstClear.titles.length > 0 && (
                <div className="text-xs text-purple-400">称号: {selectedDungeon.rewards.firstClear.titles.join(', ')}</div>
              )}
            </div>
            
            <div className="space-y-2 mb-3">
              {selectedDungeon.floors.map((floor, i) => (
                <div key={floor.id} className="p-2 rounded bg-gray-800/50 border border-gray-700">
                  <div className="font-bold text-sm text-white">{i + 1}. {floor.name}</div>
                  <div className="text-xs text-gray-400">{floor.description}</div>
                  {floor.boss && <div className="text-xs text-red-400 mt-1">BOSS: {floor.boss.name}</div>}
                </div>
              ))}
            </div>
            
            <button
              className="w-full py-2 rounded bg-purple-600/50 hover:bg-purple-600/70 text-white font-bold"
              onClick={() => onEnter(selectedDungeon.id)}
            >
              进入副本
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export const ArenaPanel: React.FC<{
  arenas: Arena[];
  playerLevel: number;
  playerRealm: string;
  playerRating: number;
  onJoin: (arenaId: string) => void;
  onViewRanking: (arenaId: string) => void;
}> = ({ arenas, playerLevel, playerRealm: _playerRealm, playerRating, onJoin, onViewRanking }) => {
  const [selectedArena, setSelectedArena] = useState<Arena | null>(null);

  const typeNames: Record<string, string> = {
    '1v1': '1v1',
    '3v3': '3v3',
    '5v5': '5v5',
    'battle_royale': '大逃杀',
    'capture_flag': '夺旗',
    'king_hill': '占山为王'
  };

  const getRatingTier = (rating: number): { name: string; color: string } => {
    if (rating >= 2400) return { name: 'Grandmaster', color: '#ff6b6b' };
    if (rating >= 2200) return { name: 'Master', color: '#ffd93d' };
    if (rating >= 2000) return { name: 'Diamond', color: '#6bcb77' };
    if (rating >= 1800) return { name: 'Platinum', color: '#4d96ff' };
    if (rating >= 1600) return { name: 'Gold', color: '#ffd93d' };
    if (rating >= 1400) return { name: 'Silver', color: '#adb5bd' };
    return { name: 'Bronze', color: '#cd7f32' };
  };

  const tier = getRatingTier(playerRating);

  return (
    <div className="space-y-3">
      <div className="p-3 rounded bg-gradient-to-r from-yellow-900/30 to-orange-900/30 border border-yellow-500/30">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-400">当前段位</span>
          <span className="font-bold" style={{ color: tier.color }}>{tier.name}</span>
        </div>
        <div className="flex items-center gap-2 mt-1">
          <div className="flex-1 h-2 bg-gray-800 rounded overflow-hidden">
            <div className="h-full bg-gradient-to-r from-yellow-500 to-orange-500" style={{ width: `${(playerRating % 200) / 200 * 100}%` }} />
          </div>
          <span className="text-xs text-gray-400">{playerRating}</span>
        </div>
      </div>

      {!selectedArena ? (
        arenas.map(arena => {
          const canJoin = playerLevel >= arena.levelRequirement;
          return (
            <div
              key={arena.id}
              className={`p-3 rounded border cursor-pointer transition-all ${
                canJoin
                  ? 'bg-gray-800/50 border-gray-600 hover:border-purple-500/50'
                  : 'bg-gray-900/50 border-gray-800 opacity-50'
              }`}
              onClick={() => canJoin && setSelectedArena(arena)}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-white">{arena.nameCn}</span>
                <span className="text-xs text-gray-400">{typeNames[arena.type]}</span>
              </div>
              <div className="text-xs text-gray-400">需要等级: Lv.{arena.levelRequirement}</div>
            </div>
          );
        })
      ) : (
        <div>
          <button className="text-xs text-gray-400 mb-2 hover:text-gray-300" onClick={() => setSelectedArena(null)}>
            ← 返回
          </button>
          
          <div className="p-4 rounded bg-gradient-to-r from-red-900/30 to-orange-900/30 border border-red-500/30">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-bold text-lg text-red-300">{selectedArena.nameCn}</h4>
              <span className="text-xs text-red-400">赛季 {selectedArena.season}</span>
            </div>
            
            <p className="text-xs text-gray-400 mb-3">{selectedArena.description}</p>
            
            <div className="mb-3">
              <div className="text-xs text-gray-400 mb-1">规则</div>
              <ul className="text-xs text-gray-300 space-y-1">
                {selectedArena.rules.map((rule, i) => (
                  <li key={i}>• {rule}</li>
                ))}
              </ul>
            </div>
            
            <div className="grid grid-cols-2 gap-2 mb-3">
              <div className="p-2 rounded bg-gray-800/50">
                <div className="text-xs text-gray-400">每日奖励</div>
                <div className="text-xs text-green-400">经验: {selectedArena.rewards.daily.exp}</div>
                <div className="text-xs text-yellow-400">金币: {selectedArena.rewards.daily.gold}</div>
              </div>
              <div className="p-2 rounded bg-gray-800/50">
                <div className="text-xs text-gray-400">每周奖励</div>
                <div className="text-xs text-green-400">经验: {selectedArena.rewards.weekly.exp}</div>
                <div className="text-xs text-yellow-400">金币: {selectedArena.rewards.weekly.gold}</div>
              </div>
            </div>
            
            <div className="flex gap-2">
              <button
                className="flex-1 py-2 rounded bg-red-600/50 hover:bg-red-600/70 text-white font-bold"
                onClick={() => onJoin(selectedArena.id)}
              >
                开始匹配
              </button>
              <button
                className="px-4 py-2 rounded bg-blue-600/50 hover:bg-blue-600/70 text-white"
                onClick={() => onViewRanking(selectedArena.id)}
              >
                排行榜
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const RankingPanel: React.FC<{
  ranking: Ranking;
  myRank: number | null;
}> = ({ ranking, myRank }) => {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-bold text-sm text-gray-300">{ranking.nameCn}</h3>
        {myRank && <span className="text-xs text-yellow-400">我的排名: #{myRank}</span>}
      </div>
      
      <div className="space-y-1">
        {ranking.entries.slice(0, 10).map(entry => (
          <div
            key={entry.playerId}
            className={`p-2 rounded flex items-center justify-between ${
              entry.rank <= 3
                ? 'bg-gradient-to-r from-yellow-900/30 to-orange-900/30 border border-yellow-500/30'
                : 'bg-gray-800/50 border border-gray-700'
            }`}
          >
            <div className="flex items-center gap-2">
              <span className={`font-bold w-6 text-center ${
                entry.rank === 1 ? 'text-yellow-400' : entry.rank === 2 ? 'text-gray-300' : entry.rank === 3 ? 'text-orange-400' : 'text-gray-400'
              }`}>
                {entry.rank <= 3 ? ['🥇', '🥈', '🥉'][entry.rank - 1] : entry.rank}
              </span>
              <span className="text-sm text-white">{entry.playerName}</span>
              {entry.title && <span className="text-xs text-purple-400">[{entry.title}]</span>}
            </div>
            <span className="text-sm text-yellow-400">{entry.value.toLocaleString()}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default {
  SkillPanel,
  TalentPanel,
  DungeonPanel,
  ArenaPanel,
  RankingPanel,
  DEFAULT_SKILLS,
  DEFAULT_TALENTS,
  DEFAULT_DUNGEONS,
  DEFAULT_ARENAS
};
