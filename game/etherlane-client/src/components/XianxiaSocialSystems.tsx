import React, { useState } from 'react';

export interface MasterDisciple {
  id: string;
  masterId: string;
  masterName: string;
  discipleId: string;
  discipleName: string;
  relationshipLevel: number;
  startDate: number;
  benefits: {
    expBonus: number;
    skillInheritance: string[];
    protection: boolean;
  };
  completedTasks: number;
  totalTasks: number;
}

export interface SwornBrother {
  id: string;
  members: {
    id: string;
    name: string;
    level: number;
    realm: string;
  }[];
  oathDate: number;
  oathLocation: string;
  oathName: string;
  benefits: {
    sharedExp: number;
    sharedGold: number;
    combatBonus: number;
    teleportFree: boolean;
  };
  level: number;
  contribution: { [memberId: string]: number };
}

export interface DaoCompanion {
  id: string;
  partner1Id: string;
  partner1Name: string;
  partner2Id: string;
  partner2Name: string;
  relationshipLevel: number;
  bondDate: number;
  bondType: 'soul' | 'life' | 'heaven';
  benefits: {
    cultivationBonus: number;
    sharedStats: number;
    resurrection: boolean;
    telepathy: boolean;
  };
  dualCultivationLevel: number;
  memories: {
    date: number;
    event: string;
    significance: number;
  }[];
}

export interface Artifact {
  id: string;
  name: string;
  nameCn: string;
  type: 'weapon' | 'armor' | 'accessory' | 'special';
  grade: 'mortal' | 'spiritual' | 'heavenly' | 'immortal' | 'chaos';
  level: number;
  maxLevel: number;
  stats: {
    [stat: string]: number;
  };
  skills: string[];
  spirit: {
    name: string;
    level: number;
    personality: string;
    affection: number;
  } | null;
  refinement: number;
  awakening: number;
  description: string;
}

export interface SecretRealm {
  id: string;
  name: string;
  nameCn: string;
  type: 'exploration' | 'treasure' | 'boss' | 'puzzle' | 'story';
  difficulty: number;
  levelRequirement: number;
  realmRequirement: string;
  duration: number;
  cooldown: number;
  rewards: {
    exp: number;
    gold: number;
    items: string[];
    artifacts: string[];
    titles: string[];
  };
  floors: {
    id: string;
    name: string;
    description: string;
    enemies: string[];
    treasures: string[];
    puzzles: string[];
    boss: string | null;
  }[];
  currentFloor: number;
  completed: boolean;
}

export interface KarmicBond {
  id: string;
  type: 'positive' | 'negative' | 'neutral' | 'special';
  targetId: string;
  targetName: string;
  strength: number;
  origin: string;
  effects: {
    type: string;
    value: number;
  }[];
  canSever: boolean;
  severCost: number;
}

export interface LifeEvent {
  id: string;
  type: 'birth' | 'breakthrough' | 'marriage' | 'death' | 'achievement' | 'tragedy' | 'fortune';
  title: string;
  description: string;
  date: number;
  location: string;
  participants: string[];
  effects: {
    type: string;
    value: number;
    permanent: boolean;
  }[];
}

export interface Destiny {
  id: string;
  name: string;
  nameCn: string;
  type: 'heavenly' | 'earthly' | 'human' | 'demonic' | 'chaotic';
  grade: 'common' | 'rare' | 'epic' | 'legendary' | 'mythic';
  effects: {
    type: string;
    value: number;
    trigger?: string;
  }[];
  description: string;
  awakened: boolean;
  awakeningCondition: {
    type: string;
    value: number | string;
  };
}

const DEFAULT_ARTIFACTS: Artifact[] = [
  {
    id: 'sword_qingfeng',
    name: 'Qingfeng Sword',
    nameCn: '清风剑',
    type: 'weapon',
    grade: 'spiritual',
    level: 1,
    maxLevel: 50,
    stats: { attack: 50, crit_rate: 5 },
    skills: ['清风斩', '剑气纵横'],
    spirit: null,
    refinement: 0,
    awakening: 0,
    description: '青云门入门法剑，蕴含清风之力'
  },
  {
    id: 'mirror_taiyi',
    name: 'Taiyi Mirror',
    nameCn: '太乙镜',
    type: 'special',
    grade: 'heavenly',
    level: 1,
    maxLevel: 100,
    stats: { magic_attack: 100, defense: 50 },
    skills: ['照妖', '破幻', '太乙神光'],
    spirit: { name: '镜灵', level: 1, personality: 'wise', affection: 50 },
    refinement: 0,
    awakening: 0,
    description: '上古神器，可照见一切虚妄'
  },
  {
    id: 'pagoda_xuanhuang',
    name: 'Xuanhuang Pagoda',
    nameCn: '玄黄塔',
    type: 'special',
    grade: 'immortal',
    level: 1,
    maxLevel: 200,
    stats: { max_hp: 500, defense: 200, all_resistance: 20 },
    skills: ['玄黄护体', '天地玄黄', '镇压万法'],
    spirit: { name: '塔灵', level: 1, personality: 'protective', affection: 50 },
    refinement: 0,
    awakening: 0,
    description: '传说中镇压天地玄黄之气的至宝'
  }
];

const DEFAULT_SECRET_REALMS: SecretRealm[] = [
  {
    id: 'realm_qingyun',
    name: 'Qingyun Secret Realm',
    nameCn: '青云秘境',
    type: 'exploration',
    difficulty: 1,
    levelRequirement: 10,
    realmRequirement: 'qi_refining',
    duration: 3600,
    cooldown: 86400,
    rewards: { exp: 5000, gold: 1000, items: ['青云令', '筑基丹'], artifacts: [], titles: ['青云弟子'] },
    floors: [
      { id: 'f1', name: '入口', description: '秘境入口，灵气浓郁', enemies: ['灵猴', '青蛇'], treasures: ['灵草', '灵石'], puzzles: [], boss: null },
      { id: 'f2', name: '试炼场', description: '青云门先祖留下的试炼', enemies: ['傀儡', '幻象'], treasures: ['功法残卷'], puzzles: ['阵法'], boss: '试炼守护者' },
      { id: 'f3', name: '传承殿', description: '传承所在', enemies: [], treasures: ['青云传承'], puzzles: ['心魔'], boss: '传承守护者' }
    ],
    currentFloor: 0,
    completed: false
  },
  {
    id: 'realm_dragon',
    name: 'Dragon Tomb',
    nameCn: '真龙墓',
    type: 'boss',
    difficulty: 5,
    levelRequirement: 50,
    realmRequirement: 'golden_core',
    duration: 7200,
    cooldown: 604800,
    rewards: { exp: 100000, gold: 50000, items: ['龙鳞', '龙血', '龙珠'], artifacts: ['龙骨剑'], titles: ['屠龙者'] },
    floors: [
      { id: 'f1', name: '龙墓入口', description: '古老的龙墓入口', enemies: ['龙魂', '骨龙'], treasures: ['龙鳞'], puzzles: [], boss: null },
      { id: 'f2', name: '龙息之地', description: '充满龙息的危险区域', enemies: ['幼龙', '龙骑士亡灵'], treasures: ['龙血'], puzzles: [], boss: '守护龙王' },
      { id: 'f3', name: '龙帝陵寝', description: '龙帝长眠之地', enemies: [], treasures: ['龙珠', '龙帝传承'], puzzles: [], boss: '龙帝之魂' }
    ],
    currentFloor: 0,
    completed: false
  },
  {
    id: 'realm_chaos',
    name: 'Chaos Void',
    nameCn: '混沌虚空',
    type: 'story',
    difficulty: 10,
    levelRequirement: 100,
    realmRequirement: 'nascent_soul',
    duration: 14400,
    cooldown: 2592000,
    rewards: { exp: 1000000, gold: 500000, items: ['混沌之精', '虚空碎片'], artifacts: ['混沌珠'], titles: ['虚空行者'] },
    floors: [
      { id: 'f1', name: '虚空边缘', description: '混沌与秩序的交界', enemies: ['虚空兽', '混沌魔'], treasures: ['虚空碎片'], puzzles: ['空间迷宫'], boss: null },
      { id: 'f2', name: '混沌深处', description: '混沌之力最浓郁的地方', enemies: ['混沌领主'], treasures: ['混沌之精'], puzzles: ['时间循环'], boss: '混沌守护者' },
      { id: 'f3', name: '本源之地', description: '世界的本源所在', enemies: [], treasures: ['本源之力'], puzzles: ['因果'], boss: '混沌本源' }
    ],
    currentFloor: 0,
    completed: false
  }
];

const DEFAULT_DESTINIES: Destiny[] = [
  {
    id: 'destiny_sword',
    name: 'Sword Dao Destiny',
    nameCn: '剑道天命',
    type: 'heavenly',
    grade: 'legendary',
    effects: [
      { type: 'sword_damage', value: 50 },
      { type: 'sword_crit', value: 20, trigger: 'sword_attack' }
    ],
    description: '天生剑心，剑道大成',
    awakened: false,
    awakeningCondition: { type: 'realm', value: 'golden_core' }
  },
  {
    id: 'destiny_healing',
    name: 'Healing Destiny',
    nameCn: '医道天命',
    type: 'human',
    grade: 'epic',
    effects: [
      { type: 'healing_power', value: 100 },
      { type: 'pill_success', value: 30, trigger: 'alchemy' }
    ],
    description: '悬壶济世，医者仁心',
    awakened: false,
    awakeningCondition: { type: 'karma', value: 500 }
  },
  {
    id: 'destiny_demon',
    name: 'Demon Destiny',
    nameCn: '魔道天命',
    type: 'demonic',
    grade: 'mythic',
    effects: [
      { type: 'demonic_power', value: 100 },
      { type: 'soul_absorption', value: 1, trigger: 'kill' }
    ],
    description: '入魔之道，以杀证道',
    awakened: false,
    awakeningCondition: { type: 'karma', value: -500 }
  },
  {
    id: 'destiny_chaos',
    name: 'Chaos Destiny',
    nameCn: '混沌天命',
    type: 'chaotic',
    grade: 'mythic',
    effects: [
      { type: 'all_stats', value: 30 },
      { type: 'chaos_resistance', value: 100 }
    ],
    description: '混沌之子，万法归一',
    awakened: false,
    awakeningCondition: { type: 'spirit_root', value: 'chaos_root' }
  }
];

export const MasterDisciplePanel: React.FC<{
  masterDisciple: MasterDisciple | null;
  isMaster: boolean;
  onAcceptDisciple: (discipleId: string) => void;
  onBecomeDisciple: (masterId: string) => void;
  onExpel: () => void;
  onLeave: () => void;
  onCompleteTask: (taskId: string) => void;
}> = ({ masterDisciple, isMaster, onAcceptDisciple, onBecomeDisciple, onExpel, onLeave, onCompleteTask: _onCompleteTask }) => {
  const [searchId, setSearchId] = useState('');

  return (
    <div className="space-y-4">
      {masterDisciple ? (
        <div className="p-4 rounded bg-gradient-to-r from-yellow-900/30 to-orange-900/30 border border-yellow-500/30">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-bold text-lg text-yellow-300">
              {isMaster ? '弟子' : '师尊'}
            </h3>
            <span className="text-xs text-yellow-400">
              关系等级: {masterDisciple.relationshipLevel}
            </span>
          </div>
          
          <div className="text-sm text-white mb-2">
            {isMaster ? masterDisciple.discipleName : masterDisciple.masterName}
          </div>
          
          <div className="text-xs text-gray-400 mb-2">
            拜师时间: {new Date(masterDisciple.startDate).toLocaleDateString()}
          </div>
          
          <div className="grid grid-cols-2 gap-2 mb-3">
            <div className="p-2 rounded bg-gray-800/50">
              <div className="text-xs text-gray-400">经验加成</div>
              <div className="text-sm text-green-400">+{masterDisciple.benefits.expBonus}%</div>
            </div>
            <div className="p-2 rounded bg-gray-800/50">
              <div className="text-xs text-gray-400">任务进度</div>
              <div className="text-sm text-blue-400">{masterDisciple.completedTasks}/{masterDisciple.totalTasks}</div>
            </div>
          </div>
          
          {masterDisciple.benefits.skillInheritance.length > 0 && (
            <div className="mb-3">
              <div className="text-xs text-gray-400 mb-1">传承技能</div>
              <div className="flex gap-1 flex-wrap">
                {masterDisciple.benefits.skillInheritance.map((skill, i) => (
                  <span key={i} className="text-xs px-2 py-1 rounded bg-purple-700/50 text-purple-300">{skill}</span>
                ))}
              </div>
            </div>
          )}
          
          <div className="flex gap-2">
            {isMaster ? (
              <button className="flex-1 py-2 rounded bg-red-600/50 hover:bg-red-600/70 text-white text-sm" onClick={onExpel}>
                逐出师门
              </button>
            ) : (
              <button className="flex-1 py-2 rounded bg-red-600/50 hover:bg-red-600/70 text-white text-sm" onClick={onLeave}>
                叛出师门
              </button>
            )}
          </div>
        </div>
      ) : (
        <div>
          <div className="p-4 rounded bg-gray-800/50 border border-gray-700 mb-4">
            <h4 className="font-bold text-sm text-gray-300 mb-2">
              {isMaster ? '收徒' : '拜师'}
            </h4>
            <div className="flex gap-2">
              <input
                className="flex-1 p-2 rounded bg-gray-800 border border-gray-600 text-white text-sm"
                placeholder={isMaster ? '输入弟子ID' : '输入师尊ID'}
                value={searchId}
                onChange={e => setSearchId(e.target.value)}
              />
              <button
                className="px-4 py-2 rounded bg-yellow-600/50 hover:bg-yellow-600/70 text-white text-sm"
                onClick={() => {
                  if (isMaster) {
                    onAcceptDisciple(searchId);
                  } else {
                    onBecomeDisciple(searchId);
                  }
                  setSearchId('');
                }}
              >
                {isMaster ? '收徒' : '拜师'}
              </button>
            </div>
          </div>
          
          <div className="text-xs text-gray-400">
            <p className="mb-1">师徒系统说明：</p>
            <ul className="list-disc list-inside space-y-1">
              <li>师徒可获得经验加成</li>
              <li>师尊可传授技能给弟子</li>
              <li>完成师徒任务可获得奖励</li>
              <li>关系等级越高，加成越多</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export const SwornBrotherPanel: React.FC<{
  swornBrother: SwornBrother | null;
  onCreateOath: (name: string, memberIds: string[]) => void;
  onInviteMember: (memberId: string) => void;
  onLeave: () => void;
  onContribute: (amount: number) => void;
}> = ({ swornBrother, onCreateOath, onInviteMember, onLeave, onContribute }) => {
  const [oathName, setOathName] = useState('');
  const [memberId, setMemberId] = useState('');
  const [contributionAmount, setContributionAmount] = useState(100);

  return (
    <div className="space-y-4">
      {swornBrother ? (
        <div className="p-4 rounded bg-gradient-to-r from-red-900/30 to-pink-900/30 border border-red-500/30">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-bold text-lg text-red-300">{swornBrother.oathName}</h3>
            <span className="text-xs text-red-400">Lv.{swornBrother.level}</span>
          </div>
          
          <div className="text-xs text-gray-400 mb-2">
            结义时间: {new Date(swornBrother.oathDate).toLocaleDateString()} | 地点: {swornBrother.oathLocation}
          </div>
          
          <div className="grid grid-cols-2 gap-2 mb-3">
            <div className="p-2 rounded bg-gray-800/50">
              <div className="text-xs text-gray-400">经验共享</div>
              <div className="text-sm text-green-400">+{swornBrother.benefits.sharedExp}%</div>
            </div>
            <div className="p-2 rounded bg-gray-800/50">
              <div className="text-xs text-gray-400">战斗加成</div>
              <div className="text-sm text-blue-400">+{swornBrother.benefits.combatBonus}%</div>
            </div>
          </div>
          
          <div className="mb-3">
            <div className="text-xs text-gray-400 mb-1">结义兄弟</div>
            <div className="space-y-1">
              {swornBrother.members.map((member, i) => (
                <div key={member.id} className="flex items-center justify-between p-1 rounded bg-gray-800/30">
                  <span className="text-sm text-white">{i + 1}. {member.name}</span>
                  <span className="text-xs text-gray-400">Lv.{member.level}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex gap-2 mb-3">
            <input
              className="flex-1 p-2 rounded bg-gray-800 border border-gray-600 text-white text-sm"
              placeholder="邀请成员ID"
              value={memberId}
              onChange={e => setMemberId(e.target.value)}
            />
            <button
              className="px-3 py-2 rounded bg-blue-600/50 hover:bg-blue-600/70 text-white text-sm"
              onClick={() => { onInviteMember(memberId); setMemberId(''); }}
            >
              邀请
            </button>
          </div>
          
          <div className="flex gap-2 mb-3">
            <input
              type="number"
              className="flex-1 p-2 rounded bg-gray-800 border border-gray-600 text-white text-sm"
              placeholder="贡献金额"
              value={contributionAmount}
              onChange={e => setContributionAmount(parseInt(e.target.value) || 0)}
            />
            <button
              className="px-3 py-2 rounded bg-green-600/50 hover:bg-green-600/70 text-white text-sm"
              onClick={() => onContribute(contributionAmount)}
            >
              贡献
            </button>
          </div>
          
          <button className="w-full py-2 rounded bg-red-600/50 hover:bg-red-600/70 text-white text-sm" onClick={onLeave}>
            解除结义
          </button>
        </div>
      ) : (
        <div className="p-4 rounded bg-gray-800/50 border border-gray-700">
          <h4 className="font-bold text-sm text-gray-300 mb-2">结义金兰</h4>
          <div className="mb-3">
            <input
              className="w-full p-2 rounded bg-gray-800 border border-gray-600 text-white text-sm mb-2"
              placeholder="结义名称（如：桃园三结义）"
              value={oathName}
              onChange={e => setOathName(e.target.value)}
            />
            <button
              className="w-full py-2 rounded bg-red-600/50 hover:bg-red-600/70 text-white"
              onClick={() => { onCreateOath(oathName, []); setOathName(''); }}
            >
              发起结义
            </button>
          </div>
          <div className="text-xs text-gray-400">
            <p className="mb-1">结义系统说明：</p>
            <ul className="list-disc list-inside space-y-1">
              <li>结义兄弟可共享经验和金币</li>
              <li>组队战斗获得额外加成</li>
              <li>可免费传送到兄弟身边</li>
              <li>结义等级越高，福利越多</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export const DaoCompanionPanel: React.FC<{
  daoCompanion: DaoCompanion | null;
  onPropose: (partnerId: string, bondType: 'soul' | 'life' | 'heaven') => void;
  onAccept: () => void;
  onReject: () => void;
  onDualCultivate: () => void;
  onDivorce: () => void;
  pendingProposal: { from: string; type: string } | null;
}> = ({ daoCompanion, onPropose, onAccept, onReject, onDualCultivate, onDivorce, pendingProposal }) => {
  const [partnerId, setPartnerId] = useState('');
  const [bondType, setBondType] = useState<'soul' | 'life' | 'heaven'>('soul');

  const bondTypeNames: Record<string, string> = {
    soul: '灵魂伴侣',
    life: '生死伴侣',
    heaven: '天道伴侣'
  };

  const bondTypeColors: Record<string, string> = {
    soul: '#60a5fa',
    life: '#f87171',
    heaven: '#fbbf24'
  };

  return (
    <div className="space-y-4">
      {pendingProposal && (
        <div className="p-4 rounded bg-gradient-to-r from-pink-900/30 to-red-900/30 border border-pink-500/30 mb-4">
          <h4 className="font-bold text-sm text-pink-300 mb-2">道侣求婚</h4>
          <p className="text-sm text-white mb-2">{pendingProposal.from} 向你提出道侣请求</p>
          <p className="text-xs text-gray-400 mb-3">类型: {bondTypeNames[pendingProposal.type]}</p>
          <div className="flex gap-2">
            <button className="flex-1 py-2 rounded bg-pink-600/50 hover:bg-pink-600/70 text-white" onClick={onAccept}>
              接受
            </button>
            <button className="flex-1 py-2 rounded bg-gray-600/50 hover:bg-gray-600/70 text-white" onClick={onReject}>
              拒绝
            </button>
          </div>
        </div>
      )}

      {daoCompanion ? (
        <div className="p-4 rounded bg-gradient-to-r from-pink-900/30 to-purple-900/30 border border-pink-500/30">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-bold text-lg text-pink-300">道侣</h3>
            <span className="text-xs px-2 py-1 rounded" style={{ backgroundColor: bondTypeColors[daoCompanion.bondType] + '30', color: bondTypeColors[daoCompanion.bondType] }}>
              {bondTypeNames[daoCompanion.bondType]}
            </span>
          </div>
          
          <div className="text-center mb-3">
            <div className="text-lg text-white">{daoCompanion.partner1Name} ❤ {daoCompanion.partner2Name}</div>
            <div className="text-xs text-gray-400">结缘时间: {new Date(daoCompanion.bondDate).toLocaleDateString()}</div>
          </div>
          
          <div className="grid grid-cols-2 gap-2 mb-3">
            <div className="p-2 rounded bg-gray-800/50">
              <div className="text-xs text-gray-400">关系等级</div>
              <div className="text-sm text-pink-400">{daoCompanion.relationshipLevel}</div>
            </div>
            <div className="p-2 rounded bg-gray-800/50">
              <div className="text-xs text-gray-400">双修等级</div>
              <div className="text-sm text-purple-400">{daoCompanion.dualCultivationLevel}</div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-2 mb-3">
            <div className="p-2 rounded bg-gray-800/50">
              <div className="text-xs text-gray-400">修炼加成</div>
              <div className="text-sm text-green-400">+{daoCompanion.benefits.cultivationBonus}%</div>
            </div>
            <div className="p-2 rounded bg-gray-800/50">
              <div className="text-xs text-gray-400">属性共享</div>
              <div className="text-sm text-blue-400">+{daoCompanion.benefits.sharedStats}%</div>
            </div>
          </div>
          
          {daoCompanion.benefits.telepathy && (
            <div className="text-xs text-purple-400 mb-3">✨ 心灵感应：可与道侣远程交流</div>
          )}
          
          <div className="flex gap-2 mb-3">
            <button className="flex-1 py-2 rounded bg-purple-600/50 hover:bg-purple-600/70 text-white" onClick={onDualCultivate}>
              双修
            </button>
          </div>
          
          <button className="w-full py-2 rounded bg-red-600/50 hover:bg-red-600/70 text-white text-sm" onClick={onDivorce}>
            解除道侣关系
          </button>
        </div>
      ) : (
        <div className="p-4 rounded bg-gray-800/50 border border-gray-700">
          <h4 className="font-bold text-sm text-gray-300 mb-2">寻找道侣</h4>
          <div className="space-y-2 mb-3">
            <input
              className="w-full p-2 rounded bg-gray-800 border border-gray-600 text-white text-sm"
              placeholder="对方ID"
              value={partnerId}
              onChange={e => setPartnerId(e.target.value)}
            />
            <select
              className="w-full p-2 rounded bg-gray-800 border border-gray-600 text-white text-sm"
              value={bondType}
              onChange={e => setBondType(e.target.value as 'soul' | 'life' | 'heaven')}
            >
              <option value="soul">灵魂伴侣 - 修炼加成+10%</option>
              <option value="life">生死伴侣 - 属性共享+20%，可复活</option>
              <option value="heaven">天道伴侣 - 全属性+15%，心灵感应</option>
            </select>
            <button
              className="w-full py-2 rounded bg-pink-600/50 hover:bg-pink-600/70 text-white"
              onClick={() => { onPropose(partnerId, bondType); setPartnerId(''); }}
            >
              发求婚请求
            </button>
          </div>
          <div className="text-xs text-gray-400">
            <p className="mb-1">道侣系统说明：</p>
            <ul className="list-disc list-inside space-y-1">
              <li>道侣可获得修炼加成</li>
              <li>双修可提升修为</li>
              <li>生死伴侣可互相复活</li>
              <li>天道伴侣可心灵感应</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export const ArtifactPanel: React.FC<{
  artifacts: Artifact[];
  equippedArtifact: string | null;
  onEquip: (artifactId: string) => void;
  onRefine: (artifactId: string) => void;
  onAwaken: (artifactId: string) => void;
  onCommunicate: (artifactId: string) => void;
}> = ({ artifacts, equippedArtifact, onEquip, onRefine, onAwaken, onCommunicate }) => {
  const [selectedArtifact, setSelectedArtifact] = useState<Artifact | null>(null);

  const gradeColors: Record<string, string> = {
    mortal: '#9ca3af',
    spiritual: '#4ade80',
    heavenly: '#60a5fa',
    immortal: '#fbbf24',
    chaos: '#a855f7'
  };

  return (
    <div className="flex gap-4">
      <div className="w-1/2 space-y-2">
        <h3 className="font-bold text-sm text-gray-300 mb-2">法宝列表</h3>
        {artifacts.map(artifact => (
          <div
            key={artifact.id}
            className={`p-2 rounded border cursor-pointer transition-all ${
              selectedArtifact?.id === artifact.id
                ? 'bg-purple-900/30 border-purple-500'
                : equippedArtifact === artifact.id
                  ? 'bg-green-900/30 border-green-500'
                  : 'bg-gray-800/50 border-gray-600 hover:border-purple-500/50'
            }`}
            onClick={() => setSelectedArtifact(artifact)}
          >
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm" style={{ color: gradeColors[artifact.grade] }}>
                {artifact.nameCn}
              </span>
              <span className="text-xs text-gray-400">Lv.{artifact.level}/{artifact.maxLevel}</span>
            </div>
            <div className="text-xs text-gray-400">{artifact.type}</div>
          </div>
        ))}
      </div>

      <div className="w-1/2 p-3 rounded bg-gray-800/50 border border-gray-700">
        {selectedArtifact ? (
          <div>
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-bold text-lg" style={{ color: gradeColors[selectedArtifact.grade] }}>
                {selectedArtifact.nameCn}
              </h4>
              <span className="text-xs px-2 py-1 rounded" style={{ backgroundColor: gradeColors[selectedArtifact.grade] + '30', color: gradeColors[selectedArtifact.grade] }}>
                {selectedArtifact.grade === 'mortal' ? '凡器' : selectedArtifact.grade === 'spiritual' ? '灵器' : selectedArtifact.grade === 'heavenly' ? '天器' : selectedArtifact.grade === 'immortal' ? '仙器' : '混沌至宝'}
              </span>
            </div>
            
            <p className="text-xs text-gray-400 mb-3">{selectedArtifact.description}</p>
            
            <div className="grid grid-cols-2 gap-2 mb-3">
              <div className="p-2 rounded bg-gray-900/50">
                <div className="text-xs text-gray-400">等级</div>
                <div className="text-sm text-white">{selectedArtifact.level}/{selectedArtifact.maxLevel}</div>
              </div>
              <div className="p-2 rounded bg-gray-900/50">
                <div className="text-xs text-gray-400">炼化</div>
                <div className="text-sm text-white">{selectedArtifact.refinement}/10</div>
              </div>
            </div>
            
            <div className="mb-3">
              <div className="text-xs text-gray-400 mb-1">属性</div>
              <div className="flex gap-2 flex-wrap">
                {Object.entries(selectedArtifact.stats).map(([stat, value]) => (
                  <span key={stat} className="text-xs px-2 py-1 rounded bg-gray-700 text-green-400">
                    +{value} {stat}
                  </span>
                ))}
              </div>
            </div>
            
            {selectedArtifact.skills.length > 0 && (
              <div className="mb-3">
                <div className="text-xs text-gray-400 mb-1">技能</div>
                <div className="flex gap-1 flex-wrap">
                  {selectedArtifact.skills.map((skill, i) => (
                    <span key={i} className="text-xs px-2 py-1 rounded bg-purple-700/50 text-purple-300">{skill}</span>
                  ))}
                </div>
              </div>
            )}
            
            {selectedArtifact.spirit && (
              <div className="p-2 rounded bg-blue-900/30 border border-blue-500/30 mb-3">
                <div className="text-xs text-blue-400 mb-1">器灵: {selectedArtifact.spirit.name}</div>
                <div className="text-xs text-gray-400">等级: {selectedArtifact.spirit.level} | 好感: {selectedArtifact.spirit.affection}</div>
                <button
                  className="w-full mt-2 py-1 rounded bg-blue-600/50 hover:bg-blue-600/70 text-white text-xs"
                  onClick={() => onCommunicate(selectedArtifact.id)}
                >
                  与器灵交流
                </button>
              </div>
            )}
            
            <div className="space-y-2">
              <button
                className={`w-full py-2 rounded text-sm ${equippedArtifact === selectedArtifact.id ? 'bg-gray-600 text-gray-400' : 'bg-green-600/50 hover:bg-green-600/70 text-white'}`}
                onClick={() => onEquip(selectedArtifact.id)}
                disabled={equippedArtifact === selectedArtifact.id}
              >
                {equippedArtifact === selectedArtifact.id ? '已装备' : '装备'}
              </button>
              <button
                className="w-full py-2 rounded bg-orange-600/50 hover:bg-orange-600/70 text-white text-sm"
                onClick={() => onRefine(selectedArtifact.id)}
              >
                炼化法宝
              </button>
              <button
                className="w-full py-2 rounded bg-purple-600/50 hover:bg-purple-600/70 text-white text-sm"
                onClick={() => onAwaken(selectedArtifact.id)}
              >
                觉醒法宝
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center text-gray-500 py-8">选择一个法宝查看详情</div>
        )}
      </div>
    </div>
  );
};

export const SecretRealmPanel: React.FC<{
  realms: SecretRealm[];
  playerLevel: number;
  playerRealm: string;
  onEnter: (realmId: string) => void;
  onProgress: (realmId: string, floorId: string) => void;
}> = ({ realms, playerLevel, playerRealm: _playerRealm, onEnter, onProgress: _onProgress }) => {
  const [selectedRealm, setSelectedRealm] = useState<SecretRealm | null>(null);

  const realmTypeNames: Record<string, string> = {
    exploration: '探索',
    treasure: '寻宝',
    boss: '挑战',
    puzzle: '解谜',
    story: '剧情'
  };

  const realmTypeColors: Record<string, string> = {
    exploration: '#4ade80',
    treasure: '#fbbf24',
    boss: '#f87171',
    puzzle: '#60a5fa',
    story: '#a855f7'
  };

  return (
    <div className="space-y-3">
      <h3 className="font-bold text-sm text-gray-300 mb-2">秘境列表</h3>
      
      {!selectedRealm ? (
        realms.map(realm => {
          const canEnter = playerLevel >= realm.levelRequirement;
          return (
            <div
              key={realm.id}
              className={`p-3 rounded border cursor-pointer transition-all ${
                canEnter
                  ? 'bg-gray-800/50 border-gray-600 hover:border-purple-500/50'
                  : 'bg-gray-900/50 border-gray-800 opacity-50'
              }`}
              onClick={() => canEnter && setSelectedRealm(realm)}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-white">{realm.nameCn}</span>
                <span className="text-xs px-2 py-1 rounded" style={{ backgroundColor: realmTypeColors[realm.type] + '30', color: realmTypeColors[realm.type] }}>
                  {realmTypeNames[realm.type]}
                </span>
              </div>
              <div className="text-xs text-gray-400">
                难度: {'★'.repeat(realm.difficulty)} | 需要等级: Lv.{realm.levelRequirement}
              </div>
              {realm.completed && <span className="text-xs text-green-400">✓ 已通关</span>}
            </div>
          );
        })
      ) : (
        <div>
          <button
            className="text-xs text-gray-400 mb-2 hover:text-gray-300"
            onClick={() => setSelectedRealm(null)}
          >
            ← 返回
          </button>
          
          <div className="p-4 rounded bg-gradient-to-r from-purple-900/30 to-blue-900/30 border border-purple-500/30">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-bold text-lg text-purple-300">{selectedRealm.nameCn}</h4>
              <span className="text-xs text-purple-400">难度: {'★'.repeat(selectedRealm.difficulty)}</span>
            </div>
            
            <div className="text-xs text-gray-400 mb-3">
              持续时间: {selectedRealm.duration / 60}分钟 | 冷却: {selectedRealm.cooldown / 3600}小时
            </div>
            
            <div className="mb-3">
              <div className="text-xs text-gray-400 mb-1">层数进度</div>
              <div className="flex gap-1">
                {selectedRealm.floors.map((floor, i) => (
                  <div
                    key={floor.id}
                    className={`flex-1 h-2 rounded ${
                      i < selectedRealm.currentFloor
                        ? 'bg-green-500'
                        : i === selectedRealm.currentFloor
                          ? 'bg-yellow-500'
                          : 'bg-gray-700'
                    }`}
                  />
                ))}
              </div>
            </div>
            
            <div className="space-y-2 mb-3">
              {selectedRealm.floors.map((floor, i) => (
                <div
                  key={floor.id}
                  className={`p-2 rounded border ${
                    i === selectedRealm.currentFloor
                      ? 'bg-yellow-900/30 border-yellow-500/50'
                      : i < selectedRealm.currentFloor
                        ? 'bg-green-900/30 border-green-500/50'
                        : 'bg-gray-800/50 border-gray-700'
                  }`}
                >
                  <div className="font-bold text-sm text-white">{floor.name}</div>
                  <div className="text-xs text-gray-400">{floor.description}</div>
                  {floor.boss && <div className="text-xs text-red-400 mt-1">BOSS: {floor.boss}</div>}
                </div>
              ))}
            </div>
            
            <div className="p-2 rounded bg-gray-800/50 mb-3">
              <div className="text-xs text-gray-400 mb-1">通关奖励</div>
              <div className="text-xs">
                <span className="text-green-400">经验: {selectedRealm.rewards.exp}</span>
                <span className="text-yellow-400 ml-2">金币: {selectedRealm.rewards.gold}</span>
              </div>
              {selectedRealm.rewards.titles.length > 0 && (
                <div className="text-xs text-purple-400 mt-1">
                  称号: {selectedRealm.rewards.titles.join(', ')}
                </div>
              )}
            </div>
            
            <button
              className="w-full py-2 rounded bg-purple-600/50 hover:bg-purple-600/70 text-white font-bold"
              onClick={() => onEnter(selectedRealm.id)}
            >
              进入秘境
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export const DestinyPanel: React.FC<{
  destinies: Destiny[];
  awakenedDestinies: string[];
  onAwaken: (destinyId: string) => void;
}> = ({ destinies, awakenedDestinies, onAwaken }) => {
  const typeColors: Record<string, string> = {
    heavenly: '#60a5fa',
    earthly: '#22c55e',
    human: '#fbbf24',
    demonic: '#f87171',
    chaotic: '#a855f7'
  };

  const gradeColors: Record<string, string> = {
    common: '#9ca3af',
    rare: '#4ade80',
    epic: '#60a5fa',
    legendary: '#fbbf24',
    mythic: '#a855f7'
  };

  return (
    <div className="space-y-3">
      <h3 className="font-bold text-sm text-gray-300 mb-2">天命系统</h3>
      
      {destinies.map(destiny => {
        const isAwakened = awakenedDestinies.includes(destiny.id);
        return (
          <div
            key={destiny.id}
            className={`p-3 rounded border ${
              isAwakened
                ? 'bg-gradient-to-r from-purple-900/30 to-blue-900/30 border-purple-500/50'
                : 'bg-gray-800/50 border-gray-700'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold" style={{ color: isAwakened ? gradeColors[destiny.grade] : '#9ca3af' }}>
                {destiny.nameCn}
              </span>
              <span className="text-xs px-2 py-1 rounded" style={{ backgroundColor: typeColors[destiny.type] + '30', color: typeColors[destiny.type] }}>
                {destiny.type === 'heavenly' ? '天道' : destiny.type === 'earthly' ? '地道' : destiny.type === 'human' ? '人道' : destiny.type === 'demonic' ? '魔道' : '混沌'}
              </span>
            </div>
            
            <p className="text-xs text-gray-400 mb-2">{destiny.description}</p>
            
            {isAwakened ? (
              <div className="flex gap-2 flex-wrap">
                {destiny.effects.map((effect, i) => (
                  <span key={i} className="text-xs px-2 py-1 rounded bg-gray-700 text-green-400">
                    +{effect.value} {effect.type}
                  </span>
                ))}
              </div>
            ) : (
              <div>
                <div className="text-xs text-gray-400 mb-2">
                  觉醒条件: {destiny.awakeningCondition.type} {destiny.awakeningCondition.value}
                </div>
                <button
                  className="w-full py-1 rounded bg-purple-600/50 hover:bg-purple-600/70 text-white text-xs"
                  onClick={() => onAwaken(destiny.id)}
                >
                  尝试觉醒
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export const KarmicBondPanel: React.FC<{
  bonds: KarmicBond[];
  onSever: (bondId: string) => void;
  onStrengthen: (bondId: string) => void;
}> = ({ bonds, onSever, onStrengthen }) => {
  const typeColors: Record<string, string> = {
    positive: '#4ade80',
    negative: '#f87171',
    neutral: '#9ca3af',
    special: '#a855f7'
  };

  return (
    <div className="space-y-3">
      <h3 className="font-bold text-sm text-gray-300 mb-2">因果羁绊</h3>
      
      {bonds.length === 0 ? (
        <div className="text-center text-gray-500 py-4">暂无因果羁绊</div>
      ) : (
        bonds.map(bond => (
          <div key={bond.id} className="p-3 rounded bg-gray-800/50 border border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold text-white">{bond.targetName}</span>
              <span className="text-xs px-2 py-1 rounded" style={{ backgroundColor: typeColors[bond.type] + '30', color: typeColors[bond.type] }}>
                {bond.type === 'positive' ? '善缘' : bond.type === 'negative' ? '恶缘' : bond.type === 'neutral' ? '凡缘' : '特殊'}
              </span>
            </div>
            
            <div className="text-xs text-gray-400 mb-2">
              起源: {bond.origin} | 强度: {bond.strength}
            </div>
            
            <div className="flex gap-2 mb-2">
              {bond.effects.map((effect, i) => (
                <span key={i} className="text-xs px-2 py-1 rounded bg-gray-700 text-green-400">
                  {effect.type}: {effect.value > 0 ? '+' : ''}{effect.value}
                </span>
              ))}
            </div>
            
            <div className="flex gap-2">
              <button
                className="flex-1 py-1 rounded bg-blue-600/50 hover:bg-blue-600/70 text-white text-xs"
                onClick={() => onStrengthen(bond.id)}
              >
                强化羁绊
              </button>
              {bond.canSever && (
                <button
                  className="flex-1 py-1 rounded bg-red-600/50 hover:bg-red-600/70 text-white text-xs"
                  onClick={() => onSever(bond.id)}
                >
                  斩断因果 ({bond.severCost}灵石)
                </button>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export const LifeEventPanel: React.FC<{
  events: LifeEvent[];
}> = ({ events }) => {
  const typeColors: Record<string, string> = {
    birth: '#60a5fa',
    breakthrough: '#fbbf24',
    marriage: '#f87171',
    death: '#9ca3af',
    achievement: '#4ade80',
    tragedy: '#f87171',
    fortune: '#fbbf24'
  };

  const typeIcons: Record<string, string> = {
    birth: '👶',
    breakthrough: '⚡',
    marriage: '💑',
    death: '💀',
    achievement: '🏆',
    tragedy: '😢',
    fortune: '💰'
  };

  return (
    <div className="space-y-3">
      <h3 className="font-bold text-sm text-gray-300 mb-2">人生大事记</h3>
      
      <div className="relative pl-6 border-l-2 border-gray-700">
        {events.map(event => (
          <div key={event.id} className="mb-4 relative">
            <div
              className="absolute -left-8 w-4 h-4 rounded-full flex items-center justify-center text-xs"
              style={{ backgroundColor: typeColors[event.type] + '30', color: typeColors[event.type] }}
            >
              {typeIcons[event.type]}
            </div>
            
            <div className="p-3 rounded bg-gray-800/50 border border-gray-700">
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-white">{event.title}</span>
                <span className="text-xs text-gray-400">
                  {new Date(event.date).toLocaleDateString()}
                </span>
              </div>
              <p className="text-xs text-gray-400 mb-1">{event.description}</p>
              <div className="text-xs text-gray-500">地点: {event.location}</div>
              
              {event.effects.length > 0 && (
                <div className="flex gap-2 mt-2">
                  {event.effects.map((effect, i) => (
                    <span key={i} className={`text-xs ${effect.permanent ? 'text-yellow-400' : 'text-green-400'}`}>
                      {effect.type}: {effect.value > 0 ? '+' : ''}{effect.value}
                      {effect.permanent && ' (永久)'}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default {
  MasterDisciplePanel,
  SwornBrotherPanel,
  DaoCompanionPanel,
  ArtifactPanel,
  SecretRealmPanel,
  DestinyPanel,
  KarmicBondPanel,
  LifeEventPanel,
  DEFAULT_ARTIFACTS,
  DEFAULT_SECRET_REALMS,
  DEFAULT_DESTINIES
};
