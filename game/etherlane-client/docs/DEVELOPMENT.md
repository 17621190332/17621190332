# 艾瑟兰：星穹纪元 - 开发文档

## 一、项目概述

### 1.1 项目信息
- **项目名称**：etherlane-client
- **技术栈**：React 18 + TypeScript + Vite + Three.js + Tailwind CSS
- **开发模式**：单机网页游戏（可扩展为多人在线）

### 1.2 目录结构

```
etherlane-client/
├── public/                     # 静态资源
│   └── vite.svg
├── src/
│   ├── assets/                 # 图片资源
│   │   └── react.svg
│   ├── components/             # UI 组件
│   │   ├── AchievementPanel.tsx      # 成就系统面板 ⭐新增
│   │   ├── AdvancedInventory.tsx     # 高级背包
│   │   ├── ArenaPanel.tsx            # 竞技场面板 ⭐新增
│   │   ├── BossBattle.tsx            # BOSS 战斗
│   │   ├── BuffDebuffPanel.tsx       # Buff/Debuff 面板 ⭐新增
│   │   ├── BuildingSystem.tsx        # 建筑系统
│   │   ├── CharacterAnimation.tsx    # 角色动画
│   │   ├── CharacterPanel.tsx        # 角色面板
│   │   ├── DungeonManager.tsx        # 副本管理
│   │   ├── DungeonSelect.tsx         # 副本选择
│   │   ├── GameHUD.tsx               # 游戏 HUD
│   │   ├── Minimap.tsx               # 小地图
│   │   ├── MMORPGHUD.tsx             # MMORPG 风格 HUD
│   │   ├── ModernInventory.tsx       # 现代背包
│   │   ├── ModernMap.tsx             # 现代地图
│   │   ├── ModernSettings.tsx        # 现代设置
│   │   ├── ModernUIPanel.tsx         # 现代 UI 面板
│   │   ├── ParticleRenderer.tsx      # 粒子渲染
│   │   ├── PartyDungeonManager.tsx   # 组队副本管理 ⭐新增
│   │   ├── QuestTracker.tsx          # 任务追踪
│   │   ├── QuickBar.tsx              # 快捷栏
│   │   ├── SkillEffects.tsx          # 技能特效
│   │   ├── TalentTree.tsx            # 天赋树 ⭐新增
│   │   ├── TransitionEffects.tsx     # 过渡特效
│   │   ├── UIAnimations.tsx          # UI 动画
│   │   ├── WeatherRenderer.tsx       # 天气渲染
│   │   ├── WorldBossPanel.tsx        # 世界 BOSS 面板 ⭐新增
│   │   ├── WorldMapVisualization.tsx # 世界地图可视化
│   │   ├── XianxiaExtendedSystems.tsx # 仙侠扩展系统 ⭐新增
│   │   ├── XianxiaGameSystems.tsx    # 仙侠游戏系统 ⭐新增
│   │   ├── XianxiaStorySystem.tsx    # 仙侠剧情系统 ⭐新增
│   │   ├── XianxiaSocialSystems.tsx  # 仙侠社交系统 ⭐新增
│   │   └── index.ts                  # 组件导出
│   ├── lib/                    # 工具库
│   │   ├── api.ts              # API 接口定义
│   │   ├── audio.ts            # 音频管理 Hook
│   │   ├── effects.ts          # 3D 特效系统
│   │   ├── localApi.ts         # 本地 API 实现
│   │   └── utils.ts            # 工具函数
│   ├── App.tsx                 # 主应用组件
│   ├── App.css                 # 全局样式
│   ├── AudioManager.ts         # 音频管理器
│   ├── AutoBattleManager.tsx   # 自动战斗管理 ⭐新增
│   ├── CharacterController.ts  # 角色控制器
│   ├── CharacterSelect.tsx     # 角色选择界面
│   ├── EffectsManager.ts       # 特效管理器
│   ├── EnemyManager.ts         # 敌人管理器
│   ├── Game3D.tsx              # 3D 游戏场景
│   ├── GameEngine.ts           # 游戏引擎
│   ├── GameHud.tsx             # 游戏 HUD
│   ├── MMORPGGameHud.tsx       # MMORPG 风格 HUD
│   ├── NPCManager.ts           # NPC 管理器
│   ├── WeatherSystem.ts        # 天气系统
│   ├── WorldBuilder.ts         # 世界构建器
│   ├── gameStore.ts            # 游戏状态定义
│   ├── index.css               # 入口样式
│   ├── main.tsx                # 应用入口
│   └── vite-env.d.ts           # Vite 类型定义
├── docs/                       # 文档目录
│   ├── PRODUCT.md              # 产品文档
│   └── DEVELOPMENT.md          # 开发文档
├── .env                        # 环境变量
├── .gitignore                  # Git 忽略配置
├── components.json             # 组件配置
├── eslint.config.js            # ESLint 配置
├── index.html                  # HTML 入口
├── package.json                # 项目配置
├── postcss.config.js           # PostCSS 配置
├── tailwind.config.js          # Tailwind 配置
├── tsconfig.json               # TypeScript 配置
├── tsconfig.app.json           # 应用 TS 配置
├── tsconfig.node.json          # Node TS 配置
└── vite.config.ts              # Vite 配置
```

---

## 二、技术栈详解

### 2.1 核心框架

| 技术 | 版本 | 用途 |
|------|------|------|
| React | 18.3.1 | UI 框架 |
| TypeScript | 5.6.2 | 类型安全 |
| Vite | 6.0.1 | 构建工具 |

### 2.2 3D 渲染

| 技术 | 版本 | 用途 |
|------|------|------|
| Three.js | 0.183.2 | 3D 渲染引擎 |

### 2.3 UI 框架

| 技术 | 版本 | 用途 |
|------|------|------|
| Tailwind CSS | 3.4.16 | 样式框架 |
| Framer Motion | 12.35.1 | 动画库 |
| clsx | 2.1.1 | 类名合并 |
| tailwind-merge | 3.5.0 | Tailwind 类名合并 |

### 2.4 开发工具

| 技术 | 版本 | 用途 |
|------|------|------|
| ESLint | 9.15.0 | 代码检查 |
| PostCSS | 8.4.49 | CSS 处理 |

---

## 三、核心模块详解

### 3.1 游戏状态管理 (gameStore.ts)

#### 核心类型定义

```typescript
// 基础类型
export interface Position { x: number; y: number; z: number; }
export type Race = 'human' | 'elf' | 'dwarf' | 'orc' | 'undead' | 'lightwing' | 'shadowblade';
export type CharClass = 'warrior' | 'mage' | 'ranger' | 'priest' | 'assassin' | 'warlock';
export type Faction = 'holy_alliance' | 'shadow_cult' | 'iron_forge' | 'star_tribe' | 'neutral';

// 物品类型
export interface Item {
  id: string;
  name: string;
  nameCn: string;
  type: 'weapon' | 'armor' | 'consumable' | 'quest' | 'fragment';
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
  level: number;
  stats?: { attack?: number; defense?: number; hp?: number; mp?: number; };
  description: string;
  icon: string;
  quantity: number;
  element?: string;
}

// 技能类型
export interface Skill {
  id: string;
  name: string;
  nameCn: string;
  description: string;
  icon: string;
  damage: number;
  manaCost: number;
  cooldown: number;
  currentCooldown: number;
  element: 'fire' | 'water' | 'wind' | 'earth' | 'light' | 'shadow' | 'physical';
  key: string;
  range: number;
  type: 'normal' | 'heal' | 'buff' | 'aoe';
}

// 敌人类型
export interface Enemy {
  id: string;
  name: string;
  nameCn: string;
  level: number;
  hp: number;
  maxHp: number;
  attack: number;
  defense: number;
  speed: number;
  type: 'normal' | 'elite' | 'boss';
  position: Position;
  isAlive: boolean;
  loot: Item[];
  aggroRange: number;
  attackRange: number;
  respawnTime: number;
  rotation: number;
  element: string;
}

// 天赋节点 ⭐新增
export interface TalentNode {
  id: string;
  name: string;
  nameCn: string;
  description: string;
  maxPoints: number;
  currentPoints: number;
  x: number;
  y: number;
  requiredNodeId?: string;
  icon: string;
  statBonus: {
    attack?: number;
    defense?: number;
    hp?: number;
    mp?: number;
    critRate?: number;
    critDamage?: number;
    dodgeRate?: number;
    comboDamage?: number;
  };
}

// Buff/Debuff ⭐新增
export interface Buff {
  id: string;
  name: string;
  nameCn: string;
  icon: string;
  type: 'buff' | 'debuff';
  duration: number;
  remainingTime: number;
  description?: string;
  effect: {
    attack?: number;
    defense?: number;
    speed?: number;
    critRate?: number;
    critDamage?: number;
    dodgeRate?: number;
    hpRegen?: number;
    mpRegen?: number;
  };
  stackable: boolean;
  stacks: number;
}

// 成就 ⭐新增
export interface Achievement {
  id: string;
  name: string;
  nameCn: string;
  description: string;
  category: 'combat' | 'exploration' | 'quest' | 'social' | 'collection' | 'special';
  points: number;
  icon: string;
  condition: { type: string; value: number; current: number };
  unlocked: boolean;
  unlockedAt: number | null;
}

// 世界 BOSS ⭐新增
export interface WorldBoss {
  id: string;
  name: string;
  nameCn: string;
  level: number;
  hp: number;
  maxHp: number;
  attack: number;
  defense: number;
  element: string;
  position: Position;
  isAlive: boolean;
  respawnTime: number;
  nextSpawnTime: number;
  participants: string[];
  loot: Item[];
}

// 组队 ⭐新增
export interface PartyMember {
  id: string;
  name: string;
  level: number;
  class: string;
  hp: number;
  maxHp: number;
  isOnline: boolean;
  isLeader: boolean;
}

export interface Party {
  id: string;
  members: PartyMember[];
  leaderId: string;
  dungeonId?: string;
  isInDungeon: boolean;
}

// 游戏状态
export interface GameState {
  player: Player;
  enemies: Enemy[];
  npcs: NPC[];
  chatMessages: ChatMessage[];
  notifications: Notification[];
  damageNumbers: DamageNumber[];
  currentZone: string;
  isInCombat: boolean;
  settings: GameSettings;
  talentTrees: TalentTree[];
  buffs: Buff[];
  achievements: Achievement[];
  worldBosses: WorldBoss[];
  party: Party | null;
  combatState: CombatState;
  // ... 更多状态
}
```

### 3.2 API 层设计

#### API 接口定义 (lib/api.ts)

```typescript
interface GameApi {
  // 用户相关
  register(): Promise<AuthResponse>;
  login(): Promise<AuthResponse>;
  
  // 角色相关
  createCharacter(name: string, race: string, classType: string, faction: string): Promise<Character>;
  getCharacter(): Promise<Character>;
  moveCharacter(zone: string, x: number, y: number): Promise<Character>;
  healCharacter(): Promise<void>;
  reviveCharacter(): Promise<void>;
  
  // 战斗相关
  battle(monsterName: string, zone: string): Promise<BattleResult>;
  dungeonBattle(dungeonId: string): Promise<DungeonResult>;
  pvpBattle(mode: string): Promise<PvpResult>;
  
  // 物品相关
  getInventory(): Promise<Item[]>;
  useItem(itemId: number): Promise<void>;
  buyItem(name: string, quantity: number): Promise<void>;
  
  // 装备相关
  getEquipment(): Promise<Equipment[]>;
  equipItem(equipmentId: number, action: 'equip' | 'unequip'): Promise<void>;
  enhanceEquipment(equipmentId: number): Promise<void>;
  sellEquipment(equipmentId: number): Promise<void>;
  
  // 宠物相关
  getPets(): Promise<Pet[]>;
  capturePet(): Promise<Pet>;
  petAction(petId: number, action: string): Promise<void>;
  
  // 坐骑相关
  getMounts(): Promise<Mount[]>;
  mountAction(mountId: number, action: string): Promise<void>;
  
  // 任务相关
  getQuests(): Promise<QuestData>;
  acceptQuest(questId: string): Promise<void>;
  completeQuest(questId: string): Promise<void>;
  abandonQuest(questId: string): Promise<void>;
  
  // 社交相关
  getFriends(): Promise<Friend[]>;
  friendAction(action: string, targetName: string): Promise<void>;
  getGuild(): Promise<GuildData>;
  sendChat(channel: string, content: string): Promise<void>;
  getChat(channel: string): Promise<ChatMessage[]>;
  
  // 排行榜
  getLevelLeaderboard(): Promise<LeaderboardEntry[]>;
  getPvpLeaderboard(): Promise<LeaderboardEntry[]>;
  
  // 天赋相关 ⭐新增
  allocateTalent(branch: string, points: number): Promise<{ message: string }>;
  
  // 副本相关
  getDungeons(): Promise<Dungeon[]>;
  
  // 商店相关
  getShop(): Promise<ShopItem[]>;
}
```

#### 本地 API 实现 (lib/localApi.ts)

```typescript
export const localApi = {
  // 角色管理
  createCharacter: async (name, race, class_type, faction) => {
    localCharacter = { ...DEFAULT_CHARACTER, name, race, class_type, faction };
    return localCharacter;
  },
  
  getCharacter: async () => localCharacter,
  
  moveCharacter: async (zone) => {
    localCharacter.current_zone = zone;
    return localCharacter;
  },
  
  // 战斗系统
  battle: async (target_name, zone) => {
    const zoneData = DEFAULT_ZONES[zone];
    const monster = zoneData?.monsters?.find(m => m.name === target_name);
    const logs = generateBattleLog(localCharacter, monster);
    const victory = logs.some(l => l.includes('胜利'));
    
    if (victory) {
      localCharacter.exp += monster.exp;
      localCharacter.gold += monster.gold;
      // 升级检查
      const expNeeded = Math.floor(100 * Math.pow(localCharacter.level + 1, 1.8));
      let leveledUp = false;
      while (localCharacter.exp >= expNeeded) {
        localCharacter.level++;
        localCharacter.max_hp += 50;
        localCharacter.max_mp += 20;
        localCharacter.attack += 5;
        localCharacter.defense += 3;
        leveledUp = true;
      }
      return { battle_log: logs, leveled_up: leveledUp };
    } else {
      localCharacter.hp = 0;
      return { battle_log: logs, leveled_up: false };
    }
  },
  
  // 装备系统
  equipItem: async (equipment_id, action) => {
    const item = localEquipment.find(e => e.id === equipment_id);
    if (item) {
      if (action === 'equip') {
        localEquipment.forEach(e => { if (e.slot === item.slot) e.equipped = false; });
        item.equipped = true;
      } else {
        item.equipped = false;
      }
    }
    return { message: action === 'equip' ? '装备成功' : '已卸下' };
  },
  
  enhanceEquipment: async (equipment_id) => {
    const item = localEquipment.find(e => e.id === equipment_id);
    if (item) {
      item.enhance_level = (item.enhance_level || 0) + 1;
      item.attack_bonus = (item.attack_bonus || 0) + 5;
      item.defense_bonus = (item.defense_bonus || 0) + 5;
    }
    return { message: `强化成功！当前等级 +${item?.enhance_level}` };
  },
  
  // ... 其他方法
};
```

### 3.3 主应用组件 (App.tsx)

#### 状态管理

```typescript
function App() {
  // 视图状态
  const [view, setView] = useState<GameView>('game');
  const [tab, setTab] = useState<GameTab>('world');
  
  // 角色状态
  const [character, setCharacter] = useState<any>(null);
  const [equipment, setEquipment] = useState<any[]>([]);
  const [inventory, setInventory] = useState<any[]>([]);
  const [pets, setPets] = useState<any[]>([]);
  const [mounts, setMounts] = useState<any[]>([]);
  const [quests, setQuests] = useState<any>({});
  const [skills, setSkills] = useState<any[]>([]);
  
  // 战斗状态
  const [battleLog, setBattleLog] = useState<string[]>([]);
  
  // 社交状态
  const [friends, setFriends] = useState<any[]>([]);
  const [guild, setGuild] = useState<any>(null);
  const [chatMessages, setChatMessages] = useState<any[]>([]);
  
  // 新增状态 ⭐
  const [achievements] = useState<Achievement[]>(DEFAULT_ACHIEVEMENTS);
  const [worldBosses] = useState<WorldBoss[]>(DEFAULT_WORLD_BOSSES);
  const [buffs] = useState<Buff[]>(DEFAULT_BUFFS);
  const [party, setParty] = useState<Party | null>(null);
  const [talentNodes, setTalentNodes] = useState<TalentNode[]>(DEFAULT_TALENT_NODES);
  
  // 自动战斗状态 ⭐新增
  const [autoBattleActive, setAutoBattleActive] = useState(false);
  const [autoBattleConfig, setAutoBattleConfig] = useState({
    useSkills: true,
    usePotions: true,
    autoLoot: true,
    healThreshold: 0.3,
    targetPriority: 'nearest' as 'nearest' | 'lowest_hp' | 'highest_level'
  });
  
  // ...
}
```

#### 自动战斗实现 ⭐新增

```typescript
const handleAutoBattle = async () => {
  if (!character || character.hp <= 0) {
    showErr('角色已死亡，无法自动战斗');
    setAutoBattleActive(false);
    return;
  }
  
  const currentZone = zones[character.current_zone] || {};
  const monsters = currentZone.monsters || [];
  
  if (monsters.length === 0) {
    showErr('当前区域没有怪物');
    return;
  }
  
  // 根据优先级选择目标
  let targetMonster;
  switch (autoBattleConfig.targetPriority) {
    case 'lowest_hp':
      targetMonster = monsters.reduce((a, b) => a.hp < b.hp ? a : b);
      break;
    case 'highest_level':
      targetMonster = monsters.reduce((a, b) => a.level > b.level ? a : b);
      break;
    default:
      targetMonster = monsters[0];
  }
  
  try {
    audioManager.play('sword_swing');
    const result = await api.battle(targetMonster.name, character.current_zone);
    setBattleLog(result.battle_log || []);
    await refreshCharacter();
    if (result.leveled_up) {
      audioManager.play('level_up');
      showMsg(`升级到${result.new_level}级！`);
    }
  } catch (e: any) { 
    showErr(e.message); 
    setAutoBattleActive(false);
  }
};

// 自动战斗定时器
useEffect(() => {
  if (!autoBattleActive || !character) return;
  
  const interval = setInterval(() => {
    if (character.hp > 0) {
      handleAutoBattle();
    } else {
      setAutoBattleActive(false);
      showErr('角色已死亡，自动战斗停止');
    }
  }, 3000);
  
  return () => clearInterval(interval);
}, [autoBattleActive, character]);
```

### 3.4 组件系统

#### 成就面板 (AchievementPanel.tsx) ⭐新增

```typescript
export const DEFAULT_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first_kill',
    name: 'First Blood',
    nameCn: '首杀',
    description: '击杀第一个敌人',
    category: 'combat',
    points: 10,
    icon: '⚔️',
    condition: { type: 'kills', value: 1, current: 0 },
    unlocked: false,
    unlockedAt: null
  },
  // ... 更多成就
];

export const AchievementPanel: React.FC<AchievementPanelProps> = ({
  achievements = DEFAULT_ACHIEVEMENTS
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  const categories = [
    { id: 'all', label: '全部', icon: '🏆' },
    { id: 'combat', label: '战斗', icon: '⚔️' },
    { id: 'exploration', label: '探索', icon: '🗺️' },
    { id: 'quest', label: '任务', icon: '📜' },
    { id: 'social', label: '社交', icon: '👥' },
    { id: 'collection', label: '收集', icon: '🎁' },
    { id: 'special', label: '特殊', icon: '⭐' }
  ];

  const filteredAchievements = selectedCategory === 'all'
    ? achievements
    : achievements.filter(a => a.category === selectedCategory);

  // 渲染成就列表...
};
```

#### 世界 BOSS 面板 (WorldBossPanel.tsx) ⭐新增

```typescript
export const DEFAULT_WORLD_BOSSES: WorldBoss[] = [
  {
    id: 'world_boss_1',
    name: 'Abyss Lord Karthus',
    nameCn: '深渊之主·卡尔萨斯',
    level: 80,
    hp: 1000000,
    maxHp: 1000000,
    attack: 200,
    defense: 100,
    element: 'shadow',
    position: { x: 0, y: 0, z: 0 },
    isAlive: true,
    respawnTime: 3600,
    nextSpawnTime: Date.now() + 3600000,
    participants: ['player1', 'player2'],
    loot: [
      { id: 'item1', name: 'Shadow Blade', nameCn: '暗影之刃', type: 'weapon', rarity: 'legendary', level: 80, stats: { attack: 100 }, description: '深渊之主的武器', icon: '⚔️', quantity: 1 }
    ]
  },
  // ... 更多 BOSS
];

export const WorldBossPanel: React.FC<WorldBossPanelProps> = ({
  worldBosses = DEFAULT_WORLD_BOSSES,
  onJoinBattle
}) => {
  const formatTime = (timestamp: number): string => {
    const now = Date.now();
    const diff = timestamp - now;
    if (diff <= 0) return '已刷新';
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${minutes}m`;
  };

  // 渲染 BOSS 列表...
};
```

#### Buff/Debuff 面板 (BuffDebuffPanel.tsx) ⭐新增

```typescript
export const DEFAULT_BUFFS: Buff[] = [
  {
    id: 'buff_attack_up',
    name: 'Attack Up',
    nameCn: '攻击提升',
    icon: '⚔️',
    type: 'buff',
    description: '提升攻击力',
    duration: 30,
    remainingTime: 30,
    effect: { attack: 10 },
    stackable: false,
    stacks: 1
  },
  {
    id: 'buff_poison',
    name: 'Poison',
    nameCn: '中毒',
    icon: '☠️',
    type: 'debuff',
    description: '持续受到伤害',
    duration: 10,
    remainingTime: 10,
    effect: {},
    stackable: true,
    stacks: 1
  },
  // ... 更多 Buff
];

export const BuffDebuffPanel: React.FC<BuffDebuffPanelProps> = ({ buffs }) => {
  const activeBuffs = buffs.filter(b => b.type === 'buff' && b.remainingTime > 0);
  const activeDebuffs = buffs.filter(b => b.type === 'debuff' && b.remainingTime > 0);

  if (activeBuffs.length === 0 && activeDebuffs.length === 0) {
    return null;
  }

  // 渲染 Buff/Debuff 图标和进度条...
};
```

#### 组队系统 (PartyDungeonManager.tsx) ⭐新增

```typescript
export const PartyDungeonManager: React.FC<PartyDungeonManagerProps> = ({
  party,
  onJoinParty,
  onCreateParty,
  onLeaveParty,
  onInviteMember,
  onKickMember,
  onStartDungeon,
  availableDungeons
}) => {
  // 队伍管理逻辑
  // 成员列表显示
  // 副本选择和开始
};
```

#### 天赋树面板 (TalentTree.tsx) ⭐新增

```typescript
export const DEFAULT_TALENT_TREE: TalentNode[] = [
  { id: 't1', name: 'Power Strike', nameCn: '强力打击', description: '增加攻击力', maxPoints: 5, currentPoints: 0, x: 0, y: 0, icon: '⚔️', statBonus: { attack: 5 } },
  { id: 't2', name: 'Iron Skin', nameCn: '铁壁', description: '增加防御力', maxPoints: 5, currentPoints: 0, x: 1, y: 0, icon: '🛡️', statBonus: { defense: 5 } },
  { id: 't4', name: 'Critical Eye', nameCn: '鹰眼', description: '增加暴击率', maxPoints: 3, currentPoints: 0, x: 0, y: 1, icon: '👁️', statBonus: { critRate: 0.02 }, requiredNodeId: 't1' },
  // ... 更多天赋节点
];

export const TalentTree: React.FC<TalentTreeProps> = ({
  nodes,
  talentPoints,
  onAllocate
}) => {
  // 检查前置天赋
  const canAllocate = (node: TalentNode) => {
    if (talentPoints <= 0 || node.currentPoints >= node.maxPoints) return false;
    if (node.requiredNodeId) {
      const required = nodes.find(n => n.id === node.requiredNodeId);
      return required && required.currentPoints > 0;
    }
    return true;
  };

  // 渲染天赋树...
};
```

### 3.5 仙侠扩展系统组件 ⭐新增

#### 修炼境界面板 (XianxiaGameSystems.tsx)

```typescript
export const CULTIVATION_REALMS: CultivationRealm[] = [
  { id: 'qi_refining', name: 'Qi Refining', nameCn: '炼气期', level: 1, expRequired: 1000, bonuses: { hp: 100, mp: 50, attack: 10, defense: 5, speed: 5 }, breakthroughItems: ['筑基丹'], breakthroughSuccessRate: 0.9, description: '修仙第一步，引气入体' },
  { id: 'foundation', name: 'Foundation Building', nameCn: '筑基期', level: 2, expRequired: 5000, bonuses: { hp: 300, mp: 150, attack: 30, defense: 15, speed: 10 }, breakthroughItems: ['金丹丹'], breakthroughSuccessRate: 0.7, description: '筑基固本，为金丹做准备' },
  // ... 更多境界
];

export const CultivationPanel: React.FC<CultivationPanelProps> = ({
  currentRealm,
  cultivationExp,
  techniques,
  onBreakthrough,
  onCultivate
}) => {
  // 境界显示
  // 突破进度
  // 功法修炼
};
```

#### 炼丹面板 (XianxiaGameSystems.tsx)

```typescript
export const PILL_RECIPES: PillRecipe[] = [
  { id: 'healing_pill', name: 'Healing Pill', nameCn: '疗伤丹', grade: 'mortal', ingredients: [{ itemId: 'spirit_grass', itemName: '灵草', quantity: 3 }], result: { itemId: 'healing_pill', itemName: '疗伤丹', quantity: 1 }, successRate: 0.9, requiredAlchemyLevel: 1, description: '恢复生命值' },
  // ... 更多丹方
];

export const AlchemyPanel: React.FC<AlchemyPanelProps> = ({
  alchemyLevel,
  recipes,
  inventory,
  onCraft
}) => {
  // 丹方列表
  // 材料检查
  // 炼制按钮
};
```

#### 灵根面板 (XianxiaExtendedSystems.tsx)

```typescript
export const SPIRIT_ROOTS: SpiritRoot[] = [
  { id: 'fire_root', name: 'Fire Spirit Root', nameCn: '火灵根', type: 'fire', grade: 'mortal', aptitudeBonus: { attack: 30, crit_rate: 5 }, cultivationSpeed: 1.0, skills: ['火球术', '烈焰焚天'], description: '火属性灵根，擅长攻击与爆发' },
  { id: 'chaos_root', name: 'Chaos Spirit Root', nameCn: '混沌灵根', type: 'chaos', grade: 'chaos', aptitudeBonus: { all_stats: 30 }, cultivationSpeed: 3.0, skills: ['混沌之力', '天地同寿'], description: '传说中的混沌灵根，万中无一' },
  // ... 更多灵根
];

export const SpiritRootPanel: React.FC<SpiritRootPanelProps> = ({
  currentRoot,
  availableRoots,
  onSelect
}) => {
  // 灵根选择
  // 属性加成显示
  // 修炼速度显示
};
```

#### 渡劫面板 (XianxiaExtendedSystems.tsx)

```typescript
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
  // ... 更多天劫
];

export const TribulationPanel: React.FC<TribulationPanelProps> = ({
  currentRealm,
  tribulationProgress,
  onStartTribulation,
  onPrepare
}) => {
  // 天劫信息
  // 波次显示
  // 准备和开始按钮
};
```

---

## 四、数据流设计

### 4.1 状态管理流程

```
用户操作 → 事件处理 → API 调用 → 状态更新 → UI 重渲染
    ↓
  音效播放
```

### 4.2 战斗流程

```
1. 用户选择怪物
2. 调用 api.battle(monsterName, zone)
3. 生成战斗日志
4. 计算伤害（考虑暴击、元素克制）
5. 更新角色状态（HP、经验、金币）
6. 检查升级
7. 返回战斗结果
8. 播放音效
9. 更新 UI
```

### 4.3 自动战斗流程 ⭐新增

```
1. 用户配置自动战斗参数
2. 启动定时器（3秒间隔）
3. 检查角色状态（HP > 0）
4. 根据优先级选择目标
5. 执行战斗
6. 更新状态
7. 循环直到停止或角色死亡
```

---

## 五、配置说明

### 5.1 游戏配置

```typescript
// 角色默认属性
const DEFAULT_CHARACTER = {
  id: 1,
  name: 'Admin',
  level: 50,
  exp: 50000,
  gold: 100000,
  star_core_fragments: 5000,
  hp: 5000,
  max_hp: 5000,
  mp: 2000,
  max_mp: 2000,
  attack: 500,
  defense: 300,
  magic_attack: 400,
  magic_defense: 250,
  speed: 150,
  crit_rate: 0.15,
  crit_damage: 1.5,
  race: 'human',
  class_type: 'swordsman',
  faction: 'human_faction',
  current_zone: 'starfall_valley',
  talent_points: 25,
  talent_build: '{"attack":10,"defense":5,"magic":5}',
  pvp_rating: 1800,
};

// 种族配置
const DEFAULT_RACES = {
  human: { name: '人类', description: '均衡发展的种族', bonuses: { hp: 50, attack: 5 } },
  elf: { name: '精灵', description: '擅长魔法的种族', bonuses: { mp: 30, magic_attack: 10 } },
  dwarf: { name: '矮人', description: '坚韧的种族', bonuses: { defense: 10, hp: 100 } },
  orc: { name: '兽人', description: '力量强大的种族', bonuses: { attack: 15, hp: 80 } },
  celestial: { name: '天族', description: '神秘的种族', bonuses: { magic_attack: 15, mp: 50 } },
};

// 职业配置
const DEFAULT_CLASSES = {
  warrior: { name: '战士', description: '近战物理输出', talent_branches: ['狂暴', '防护', '武器'], base_stats: { hp: 150, attack: 15 } },
  mage: { name: '法师', description: '远程魔法输出', talent_branches: ['火焰', '冰霜', '奥术'], base_stats: { mp: 100, magic_attack: 20 } },
  ranger: { name: '游侠', description: '远程物理输出', talent_branches: ['射击', '生存', '野兽'], base_stats: { attack: 12, speed: 10 } },
  priest: { name: '牧师', description: '治疗辅助', talent_branches: ['神圣', '暗影', '戒律'], base_stats: { mp: 80, magic_attack: 15 } },
  swordsman: { name: '剑客', description: '剑术大师', talent_branches: ['剑气', '剑意', '剑心'], base_stats: { attack: 18, speed: 8 } },
  daoist: { name: '道士', description: '道家修行者', talent_branches: ['符咒', '炼丹', '阵法'], base_stats: { mp: 90, magic_attack: 18 } },
};

// 区域配置
const DEFAULT_ZONES = {
  starfall_valley: {
    name: '星落谷',
    name_cn: '星落谷',
    description: '宁静的山谷，适合新手冒险',
    level_range: [1, 15],
    bg_color: '#0a1a2a',
    color: '#4a9eff',
    monsters: [
      { name: '野狼', level: 3, hp: 80, attack: 15, defense: 5, exp: 25, gold: 10 },
      { name: '山贼', level: 5, hp: 120, attack: 20, defense: 8, exp: 40, gold: 20 },
      { name: '巨熊', level: 8, hp: 200, attack: 35, defense: 15, exp: 80, gold: 35, type: 'elite' },
    ],
  },
  misty_forest: {
    name: '迷雾森林',
    name_cn: '迷雾森林',
    description: '神秘的森林，隐藏着危险',
    level_range: [10, 25],
    bg_color: '#0a2a1a',
    color: '#4aff9e',
    monsters: [
      { name: '毒蛇', level: 12, hp: 150, attack: 30, defense: 10, exp: 60, gold: 30 },
      { name: '树妖', level: 15, hp: 250, attack: 40, defense: 20, exp: 100, gold: 50 },
      { name: '森林守护者', level: 20, hp: 500, attack: 60, defense: 30, exp: 200, gold: 100, type: 'elite' },
    ],
  },
  dragon_peak: {
    name: '龙峰',
    name_cn: '龙峰',
    description: '传说中龙族栖息之地',
    level_range: [30, 50],
    bg_color: '#2a0a1a',
    color: '#ff4a4a',
    monsters: [
      { name: '火龙幼崽', level: 35, hp: 800, attack: 100, defense: 50, exp: 400, gold: 200 },
      { name: '龙骑士', level: 40, hp: 1200, attack: 150, defense: 80, exp: 600, gold: 350 },
      { name: '远古巨龙', level: 50, hp: 5000, attack: 300, defense: 150, exp: 2000, gold: 1000, type: 'boss' },
    ],
  },
  celestial_realm: {
    name: '天界',
    name_cn: '天界',
    description: '神仙居住的神秘领域',
    level_range: [45, 60],
    bg_color: '#1a0a3a',
    color: '#ffaa4a',
    monsters: [
      { name: '天兵', level: 48, hp: 1500, attack: 180, defense: 100, exp: 800, gold: 400 },
      { name: '天将', level: 52, hp: 2500, attack: 250, defense: 150, exp: 1200, gold: 600 },
      { name: '天王', level: 58, hp: 8000, attack: 400, defense: 200, exp: 5000, gold: 2500, type: 'world_boss' },
    ],
  },
};

// 副本配置
const DEFAULT_DUNGEONS = [
  { id: 'd1', name: '幽暗洞穴', level_req: 10, players: 1, difficulty: 'normal', boss_count: 1, rewards: ['铁剑', '生命药水x5'] },
  { id: 'd2', name: '恶魔城堡', level_req: 25, players: 3, difficulty: 'hard', boss_count: 3, rewards: ['精钢剑', '魔法药水x10'] },
  { id: 'd3', name: '龙之巢穴', level_req: 40, players: 5, difficulty: 'heroic', boss_count: 5, rewards: ['龙鳞剑', '传说宝石'] },
  { id: 'd4', name: '天界试炼', level_req: 55, players: 10, difficulty: 'legendary', boss_count: 7, rewards: ['神器碎片', '星核x100'] },
];

// 商店配置
const DEFAULT_SHOP = [
  { name: '生命药水', effect: '恢复100HP', price: 50 },
  { name: '魔法药水', effect: '恢复50MP', price: 40 },
  { name: '高级生命药水', effect: '恢复500HP', price: 200 },
  { name: '高级魔法药水', effect: '恢复200MP', price: 150 },
  { name: '传送卷轴', effect: '传送到指定地点', price: 100 },
  { name: '经验卷轴', effect: '增加50%经验1小时', price: 500 },
];
```

### 5.2 Tailwind 配置

```javascript
// tailwind.config.js
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)'
      }
    }
  },
  plugins: [],
}
```

### 5.3 Vite 配置

```typescript
// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
```

---

## 六、开发指南

### 6.1 环境搭建

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview

# 代码检查
npm run lint
```

### 6.2 代码规范

#### 命名规范
- 组件：PascalCase（如 `AchievementPanel.tsx`）
- 函数：camelCase（如 `handleBattle`）
- 常量：UPPER_SNAKE_CASE（如 `DEFAULT_CHARACTER`）
- 类型：PascalCase（如 `GameState`）

#### 文件组织
- 一个文件一个组件
- 相关类型定义放在 `gameStore.ts`
- API 实现放在 `lib/` 目录
- UI 组件放在 `components/` 目录

#### 注释规范
- 使用中文注释
- 复杂逻辑添加说明
- 公共函数添加 JSDoc

### 6.3 添加新功能

#### 添加新职业

1. 在 `lib/localApi.ts` 中添加职业配置：
```typescript
const DEFAULT_CLASSES = {
  // ... 现有职业
  newClass: { 
    name: '新职业', 
    description: '职业描述', 
    talent_branches: ['分支1', '分支2', '分支3'],
    base_stats: { hp: 100, attack: 10 }
  },
};
```

2. 在 `CharacterSelect.tsx` 中添加职业选项

#### 添加新成就 ⭐

1. 在 `components/AchievementPanel.tsx` 中添加：
```typescript
export const DEFAULT_ACHIEVEMENTS: Achievement[] = [
  // ... 现有成就
  {
    id: 'new_achievement',
    name: 'New Achievement',
    nameCn: '新成就',
    description: '成就描述',
    category: 'combat',
    points: 50,
    icon: '🏆',
    condition: { type: 'kills', value: 100, current: 0 },
    unlocked: false,
    unlockedAt: null
  },
];
```

#### 添加新世界 BOSS ⭐

1. 在 `components/WorldBossPanel.tsx` 中添加：
```typescript
export const DEFAULT_WORLD_BOSSES: WorldBoss[] = [
  // ... 现有 BOSS
  {
    id: 'new_boss',
    name: 'New Boss',
    nameCn: '新BOSS',
    level: 90,
    hp: 2000000,
    maxHp: 2000000,
    attack: 300,
    defense: 150,
    element: 'fire',
    position: { x: 0, y: 0, z: 0 },
    isAlive: true,
    respawnTime: 7200,
    nextSpawnTime: Date.now() + 7200000,
    participants: [],
    loot: []
  },
];
```

#### 添加新天赋 ⭐

1. 在 `App.tsx` 中修改 `DEFAULT_TALENT_NODES`：
```typescript
const DEFAULT_TALENT_NODES: TalentNode[] = [
  // ... 现有天赋
  { 
    id: 'new_talent', 
    name: 'New Talent', 
    nameCn: '新天赋', 
    description: '天赋描述', 
    maxPoints: 5, 
    currentPoints: 0, 
    x: 3, 
    y: 0, 
    icon: '⭐', 
    statBonus: { attack: 10 },
    requiredNodeId: 't1' // 前置天赋
  },
];
```

---

## 七、性能优化

### 7.1 3D 渲染优化

- 使用 `requestAnimationFrame` 控制渲染循环
- 粒子数量限制
- LOD（细节层次）系统
- 视锥剔除
- 阴影贴图优化

### 7.2 React 优化

- 使用 `useCallback` 缓存回调函数
- 使用 `useMemo` 缓存计算结果
- 避免不必要的重渲染
- 虚拟列表（长列表场景）

### 7.3 资源优化

- 图片压缩
- 代码分割
- 懒加载
- 缓存策略

---

## 八、测试指南

### 8.1 单元测试

```bash
# 运行测试
npm test
```

### 8.2 测试用例示例

```typescript
describe('Battle System', () => {
  it('should calculate damage correctly', () => {
    const attacker = { attack: 100, critRate: 0 };
    const defender = { defense: 50 };
    const damage = calculateDamage(attacker, defender);
    expect(damage).toBe(50);
  });
  
  it('should apply critical hit multiplier', () => {
    const attacker = { attack: 100, critRate: 1, critDamage: 2 };
    const defender = { defense: 0 };
    const damage = calculateDamage(attacker, defender, true);
    expect(damage).toBe(200);
  });
});

describe('Auto Battle System', () => {
  it('should stop when character dies', () => {
    const character = { hp: 0, max_hp: 100 };
    const result = shouldContinueAutoBattle(character);
    expect(result).toBe(false);
  });
  
  it('should select target by priority', () => {
    const monsters = [
      { name: 'A', level: 5, hp: 100 },
      { name: 'B', level: 10, hp: 50 },
      { name: 'C', level: 8, hp: 200 }
    ];
    
    const lowestHp = selectTarget(monsters, 'lowest_hp');
    expect(lowestHp.name).toBe('B');
    
    const highestLevel = selectTarget(monsters, 'highest_level');
    expect(highestLevel.name).toBe('B');
  });
});
```

---

## 九、部署指南

### 9.1 构建生产版本

```bash
npm run build
```

### 9.2 部署到静态服务器

```bash
# 上传 dist 目录到服务器
scp -r dist/* user@server:/var/www/html/
```

### 9.3 Docker 部署

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

---

## 十、常见问题

### Q1: 3D 场景卡顿
- 检查粒子数量
- 降低阴影质量
- 减少同时渲染的对象

### Q2: 音频无法播放
- 检查浏览器自动播放策略
- 确保用户交互后调用 `audioManager.resume()`

### Q3: 状态不同步
- 检查 `refreshCharacter` 调用时机
- 确保异步操作正确处理

### Q4: 自动战斗不停止
- 检查 `autoBattleActive` 状态
- 确保角色死亡时正确更新状态

---

## 十一、扩展开发

### 11.1 接入后端 API

1. 创建 `lib/remoteApi.ts`：
```typescript
const API_BASE = 'https://api.example.com';

export const remoteApi = {
  async getCharacter() {
    const response = await fetch(`${API_BASE}/character`);
    return response.json();
  },
  // ... 其他方法
};
```

2. 在 `App.tsx` 中切换 API：
```typescript
import { remoteApi as api } from './lib/remoteApi';
// 或
import { localApi as api } from './lib/localApi';
```

### 11.2 添加多人功能

1. 实现 WebSocket 连接
2. 添加房间/匹配系统
3. 实现实时同步
4. 添加服务器验证

---

## 十二、贡献指南

### 12.1 提交规范

```
feat: 添加新功能
fix: 修复 bug
docs: 文档更新
style: 代码格式
refactor: 重构
test: 测试相关
chore: 构建/工具
```

### 12.2 分支管理

- `main`: 主分支
- `develop`: 开发分支
- `feature/*`: 功能分支
- `hotfix/*`: 热修复分支

---

## 十三、更新日志

### v0.8.0 (2026-03)
- 新增命运系统
- 新增因果系统
- 新增人生事件系统

### v0.7.0 (2026-03)
- 新增师徒系统
- 新增结拜系统
- 新增道侣系统
- 新增法宝系统
- 新增秘境系统

### v0.6.0 (2026-03)
- 新增分支剧情系统
- 新增隐藏任务系统
- 新增送礼系统
- 新增人际关系系统

### v0.5.0 (2026-03)
- 新增灵根系统
- 新增渡劫系统
- 新增资质系统
- 新增五行系统
- 新增称号系统
- 新增声望系统

### v0.4.0 (2026-03)
- 新增修炼境界系统
- 新增修炼功法系统
- 新增炼丹系统
- 新增阵法系统
- 新增门派系统

### v0.3.0 (2026-03)
- 新增组队系统
- 新增天赋树系统
- 新增自动战斗系统

### v0.2.0 (2026-03)
- 新增成就系统
- 新增世界 BOSS 系统
- 新增 Buff/Debuff 系统

### v0.1.0 (2026-03)
- 初始版本
- 核心功能实现

---

*文档最后更新：2026年3月*
