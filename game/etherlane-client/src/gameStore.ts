// 游戏状态类型定义
export interface Position {
  x: number;
  y: number;
  z: number;
}

export interface Item {
  id: string;
  name: string;
  nameCn: string;
  type: 'weapon' | 'armor' | 'consumable' | 'quest' | 'fragment';
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
  level: number;
  stats?: {
    attack?: number;
    defense?: number;
    hp?: number;
    mp?: number;
  };
  description: string;
  icon: string;
  quantity: number;
  element?: string;
}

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

export interface NPC {
  id: string;
  name: string;
  nameCn: string;
  type: 'quest' | 'merchant' | 'trainer';
  position: Position;
  dialogues: string[];
}

export interface QuestObjective {
  description: string;
  current: number;
  required: number;
  completed: boolean;
}

export interface Quest {
  id: string;
  name: string;
  nameCn: string;
  description: string;
  type: 'main' | 'side' | 'faction';
  objectives: QuestObjective[];
  rewards: {
    exp: number;
    gold: number;
    items?: string[];
  };
  active: boolean;
  completed: boolean;
}

export interface Player {
  id: string;
  name: string;
  race: Race;
  charClass: CharClass;
  level: number;
  exp: number;
  expToNext: number;
  hp: number;
  maxHp: number;
  mp: number;
  maxMp: number;
  attack: number;
  defense: number;
  speed: number;
  critRate: number;
  faction: Faction;
  position: Position;
  rotation: number;
  inventory: Item[];
  skills: Skill[];
  quests: Quest[];
  gold: number;
  equipment: {
    weapon?: Item;
    armor?: Item;
    accessory?: Item;
  };
  social: {
    friends: string[];
    followers: string[];
    following: string[];
    blocked: string[];
  };
}

export interface ChatMessage {
  id: string;
  sender: string;
  content: string;
  channel: 'system' | 'world' | 'party' | 'private' | 'faction';
  timestamp: number;
  recipient?: string;
}

export interface Notification {
  id: string;
  text: string;
  type: 'success' | 'warning' | 'error' | 'info';
  timestamp: number;
}

export interface DamageNumber {
  id: string;
  value: number;
  type: 'damage' | 'critical' | 'heal' | 'miss' | 'combo';
  timestamp: number;
  x: number;
  y: number;
  z: number;
}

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

export interface TalentTree {
  id: string;
  name: string;
  nameCn: string;
  nodes: TalentNode[];
  connections: { from: string; to: string }[];
}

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

export interface Element {
  id: 'fire' | 'ice' | 'thunder' | 'water' | 'earth' | 'wind' | 'light' | 'shadow' | 'physical';
  name: string;
  nameCn: string;
  icon: string;
  color: string;
}

export interface ElementAdvantage {
  attacker: string;
  defender: string;
  multiplier: number;
}

export interface ArenaSeason {
  id: string;
  name: string;
  nameCn: string;
  startDate: number;
  endDate: number;
  isActive: boolean;
}

export interface ArenaRank {
  id: string;
  name: string;
  nameCn: string;
  minRating: number;
  maxRating: number;
  icon: string;
  color: string;
}

export interface DailyWeeklyTask {
  id: string;
  name: string;
  nameCn: string;
  description: string;
  type: 'daily' | 'weekly';
  objectives: { type: string; target: string; count: number; current: number }[];
  rewards: { exp: number; gold: number; items?: string[] };
  completed: boolean;
  claimed: boolean;
  resetTime: number;
}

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

export interface CombatState {
  isInCombat: boolean;
  isAutoBattle: boolean;
  isAfkMode: boolean;
  comboCount: number;
  comboTimer: number;
  currentTargetId?: string;
}



export interface Dialogue {
  npcName: string;
  text: string;
  options?: {
    text: string;
    action: string;
  }[];
}

export interface GameSettings {
  graphicsQuality: 'low' | 'medium' | 'high' | 'epic';
  resolution: '720p' | '1080p' | '2k' | '4k';
  fpsLimit: 30 | 60;
  masterVolume: number;
  musicVolume: number;
  sfxVolume: number;
  ambientVolume: number;
  showDamageNumbers: boolean;
  showMinimap: boolean;
  touchControlsEnabled: boolean;
  mapControlMode: 'click' | 'wasd' | 'joystick' | 'auto';
}

export interface StarPower {
  basePower: number;
  maxBasePower: number;
  purity: number;
  purityGrade: 'common' | 'fine' | 'rare' | 'epic' | 'legendary';
  elements: Record<string, number>;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  recipientId: string;
  recipientName: string;
  content: string;
  timestamp: number;
  read: boolean;
  status: 'sent' | 'delivered' | 'read';
}

export interface Conversation {
  id: string;
  participants: string[];
  lastMessage: Message | null;
  unreadCount: number;
  canReply: boolean; // 是否可以回复对方
  lastSender: string | null; // 最后发送消息的人
}

export interface GameState {
  player: Player;
  enemies: Enemy[];
  npcs: NPC[];
  chatMessages: ChatMessage[];
  notifications: Notification[];
  damageNumbers: DamageNumber[];
  showInventory: boolean;
  showQuests: boolean;
  showMap: boolean;
  showSettings: boolean;
  showDialogue: boolean;
  showSocial: boolean;
  showCharacterSelect: boolean;
  currentDialogue: Dialogue | null;
  currentZone: string;
  currentZoneCn: string;
  isInCombat: boolean;
  settings: GameSettings;
  starPower: StarPower;
  messages: Message[];
  conversations: Conversation[];
  onlinePlayers: string[];
  targetId: string | null;
  gameTime: number;
  dayNightCycle: number;
  respawnPoint: { x: number; y: number; z: number; zoneName: string };
  talentTrees: TalentTree[];
  currentTalentTree: string;
  buffs: Buff[];
  elements: Element[];
  elementAdvantages: ElementAdvantage[];
  combatState: CombatState;
  arenaSeasons: ArenaSeason[];
  currentArenaSeason: ArenaSeason | null;
  arenaRanks: ArenaRank[];
  dailyTasks: DailyWeeklyTask[];
  weeklyTasks: DailyWeeklyTask[];
  achievements: Achievement[];
  worldBosses: WorldBoss[];
  party: Party | null;
  showTalentTree: boolean;
  showAchievements: boolean;
  showArena: boolean;
  showParty: boolean;
  showWorldBoss: boolean;
}

// 初始状态
export const initialState: GameState = {
  player: {
    id: 'player-1',
    name: '冒险者',
    race: 'human',
    charClass: 'warrior',
    level: 1,
    exp: 0,
    expToNext: 100,
    hp: 100,
    maxHp: 100,
    mp: 50,
    maxMp: 50,
    attack: 10,
    defense: 5,
    speed: 3,
    critRate: 0.05,
    faction: 'neutral',
    position: { x: 0, y: 0, z: 0 },
    rotation: 0,
    inventory: [
      {
        id: 'potion-1',
        name: 'Healing Potion',
        nameCn: '治疗药水',
        type: 'consumable',
        rarity: 'common',
        level: 1,
        stats: { hp: 30 },
        description: '恢复30点生命值',
        icon: '💊',
        quantity: 5
      }
    ],
    skills: [
      {
        id: 'skill-1',
        name: 'Sword Strike',
        nameCn: '剑击',
        description: '基础攻击技能',
        icon: '⚔️',
        damage: 15,
        manaCost: 5,
        cooldown: 1,
        currentCooldown: 0,
        element: 'physical',
        key: '1',
        range: 5,
        type: 'normal'
      }
    ],
    quests: [],
    gold: 100,
    equipment: {},
    social: {
      friends: [],
      followers: [],
      following: [],
      blocked: []
    }
  },
  enemies: [],
  npcs: [],
  chatMessages: [],
  notifications: [],
  damageNumbers: [],
  showInventory: false,
  showQuests: false,
  showMap: false,
  showSettings: false,
  showDialogue: false,
  showSocial: false,
  currentDialogue: null,
  currentZone: 'starfall_village',
  currentZoneCn: '星穹村',
  isInCombat: false,
  settings: {
    graphicsQuality: 'medium',
    resolution: '1080p',
    fpsLimit: 60,
    masterVolume: 0.7,
    musicVolume: 0.5,
    sfxVolume: 0.7,
    ambientVolume: 0.4,
    showDamageNumbers: true,
    showMinimap: true,
    touchControlsEnabled: false,
    mapControlMode: 'auto'
  },
  starPower: {
    basePower: 0,
    maxBasePower: 1000,
    purity: 0,
    purityGrade: 'common',
    elements: {}
  },
  messages: [],
  conversations: [],
  onlinePlayers: ['player-1', 'player-2', 'player-3'],
  showCharacterSelect: true,
  targetId: null,
  gameTime: 0,
  dayNightCycle: 0,
  respawnPoint: { x: 0, y: 0, z: 0, zoneName: '星穹村' },
  talentTrees: [],
  currentTalentTree: 'warrior',
  buffs: [],
  elements: [
    { id: 'fire', name: 'Fire', nameCn: '火', icon: '🔥', color: '#ff4400' },
    { id: 'ice', name: 'Ice', nameCn: '冰', icon: '❄️', color: '#44aaff' },
    { id: 'thunder', name: 'Thunder', nameCn: '雷', icon: '⚡', color: '#ffcc00' },
    { id: 'water', name: 'Water', nameCn: '水', icon: '💧', color: '#0088ff' },
    { id: 'earth', name: 'Earth', nameCn: '土', icon: '🪨', color: '#886644' },
    { id: 'wind', name: 'Wind', nameCn: '风', icon: '💨', color: '#44ff88' },
    { id: 'light', name: 'Light', nameCn: '光', icon: '✨', color: '#ffdd44' },
    { id: 'shadow', name: 'Shadow', nameCn: '暗', icon: '🌑', color: '#8844cc' },
    { id: 'physical', name: 'Physical', nameCn: '物理', icon: '⚔️', color: '#aaaaaa' }
  ],
  elementAdvantages: [
    { attacker: 'fire', defender: 'ice', multiplier: 1.5 },
    { attacker: 'ice', defender: 'wind', multiplier: 1.5 },
    { attacker: 'thunder', defender: 'water', multiplier: 1.5 },
    { attacker: 'water', defender: 'fire', multiplier: 1.5 },
    { attacker: 'earth', defender: 'thunder', multiplier: 1.5 },
    { attacker: 'wind', defender: 'earth', multiplier: 1.5 },
    { attacker: 'light', defender: 'shadow', multiplier: 1.5 },
    { attacker: 'shadow', defender: 'light', multiplier: 1.5 }
  ],
  combatState: {
    isInCombat: false,
    isAutoBattle: false,
    isAfkMode: false,
    comboCount: 0,
    comboTimer: 0
  },
  arenaSeasons: [],
  currentArenaSeason: null,
  arenaRanks: [
    { id: 'bronze', name: 'Bronze', nameCn: '青铜', minRating: 0, maxRating: 1000, icon: '🥉', color: '#cd7f32' },
    { id: 'silver', name: 'Silver', nameCn: '白银', minRating: 1001, maxRating: 1500, icon: '🥈', color: '#c0c0c0' },
    { id: 'gold', name: 'Gold', nameCn: '黄金', minRating: 1501, maxRating: 2000, icon: '🥇', color: '#ffd700' },
    { id: 'platinum', name: 'Platinum', nameCn: '铂金', minRating: 2001, maxRating: 2500, icon: '💎', color: '#e5e4e2' },
    { id: 'diamond', name: 'Diamond', nameCn: '钻石', minRating: 2501, maxRating: 3000, icon: '💠', color: '#b9f2ff' },
    { id: 'master', name: 'Master', nameCn: '大师', minRating: 3001, maxRating: 99999, icon: '👑', color: '#ff69b4' }
  ],
  dailyTasks: [],
  weeklyTasks: [],
  achievements: [],
  worldBosses: [],
  party: null,
  showTalentTree: false,
  showAchievements: false,
  showArena: false,
  showParty: false,
  showWorldBoss: false
};

// 辅助函数
export function getFragmentColor(fragment: string): string {
  const colors = {
    fire: '#ff4400',
    water: '#4488ff',
    wind: '#44ff88',
    earth: '#886644',
    light: '#ffdd44',
    shadow: '#8844cc',
    physical: '#aaaaaa'
  };
  return colors[fragment as keyof typeof colors] || '#ffffff';
}

export function getFragmentName(tier: string): string {
  const names = {
    red: '红色星核碎片',
    orange: '橙色星核碎片',
    purple: '紫色星核碎片',
    blue: '蓝色星核碎片',
    green: '绿色星核碎片',
    white: '白色星核碎片'
  };
  return names[tier as keyof typeof names] || '星核碎片';
}

export type Race = 'human' | 'elf' | 'dwarf' | 'orc' | 'undead' | 'lightwing' | 'shadowblade';
export type CharClass = 'warrior' | 'mage' | 'ranger' | 'priest' | 'assassin' | 'warlock';
export type Faction = 'holy_alliance' | 'shadow_cult' | 'iron_forge' | 'star_tribe' | 'neutral';
export type FragmentTier = 'red' | 'orange' | 'purple' | 'blue' | 'green' | 'white';

export function createInitialPlayerState(name: string, race: Race, charClass: CharClass, faction: Faction): Player {
  return {
    id: 'player-1',
    name,
    race,
    charClass,
    faction,
    level: 1,
    exp: 0,
    expToNext: 100,
    hp: 100,
    maxHp: 100,
    mp: 50,
    maxMp: 50,
    attack: 10,
    defense: 5,
    speed: 3,
    critRate: 0.05,
    position: { x: 0, y: 0, z: 0 },
    rotation: 0,
    inventory: [
      {
        id: 'health_potion',
        name: 'Health Potion',
        nameCn: '治疗药水',
        type: 'consumable',
        rarity: 'common',
        level: 1,
        stats: { hp: 100 },
        description: '恢复100点生命值',
        icon: '💊',
        quantity: 5
      },
      {
        id: 'mana_potion',
        name: 'Mana Potion',
        nameCn: '法力药水',
        type: 'consumable',
        rarity: 'common',
        level: 1,
        stats: { mp: 80 },
        description: '恢复80点法力值',
        icon: '🧪',
        quantity: 3
      }
    ],
    skills: [
      {
        id: 'skill_1',
        name: 'Sword Strike',
        nameCn: '剑击',
        description: '基础攻击技能',
        icon: '⚔️',
        damage: 15,
        manaCost: 5,
        cooldown: 1,
        currentCooldown: 0,
        range: 5,
        type: 'normal',
        element: 'physical',
        key: '1'
      },
      {
        id: 'skill_2',
        name: 'Fireball',
        nameCn: '火球术',
        description: '释放一个火球攻击敌人',
        icon: '🔥',
        damage: 25,
        manaCost: 15,
        cooldown: 3,
        currentCooldown: 0,
        range: 15,
        type: 'normal',
        element: 'fire',
        key: '2'
      }
    ],
    quests: [],
    gold: 100,
    equipment: {},
    social: {
      friends: [],
      followers: [],
      following: [],
      blocked: []
    }
  };
}

export function createDefaultEnemies(): Enemy[] {
  return [
    {
      id: 'enemy_1',
      name: 'Goblin',
      nameCn: '哥布林',
      level: 1,
      hp: 50,
      maxHp: 50,
      attack: 8,
      defense: 2,
      speed: 2,
      type: 'normal',
      position: { x: 10, y: 0, z: 5 },
      isAlive: true,
      loot: [],
      aggroRange: 15,
      attackRange: 2,
      respawnTime: 30,
      rotation: 0,
      element: 'physical'
    },
    {
      id: 'enemy_2',
      name: 'Shadow Wolf',
      nameCn: '暗影狼',
      level: 2,
      hp: 80,
      maxHp: 80,
      attack: 12,
      defense: 3,
      speed: 4,
      type: 'elite',
      position: { x: -8, y: 0, z: 12 },
      isAlive: true,
      loot: [],
      aggroRange: 20,
      attackRange: 3,
      respawnTime: 60,
      rotation: 0,
      element: 'shadow'
    }
  ];
}

export function createDefaultNPCs(): NPC[] {
  return [
    {
      id: 'npc_1',
      name: 'Eldric',
      nameCn: '长老奥尔德里克',
      type: 'quest',
      position: { x: 0, y: 0, z: 0 },
      dialogues: [
        '欢迎来到星穹村，年轻的冒险者。我们的村庄正面临着来自暗影峡谷的威胁。',
        '你需要变得更强大才能对抗暗影势力。去消灭一些哥布林来证明你的实力。',
        '星穹之力在你体内流淌，你是被选中的继承者。'
      ]
    },
    {
      id: 'npc_2',
      name: 'Merchant',
      nameCn: '商人塔利',
      type: 'merchant',
      position: { x: 3, y: 0, z: 2 },
      dialogues: [
        '欢迎光临，冒险者！我这里有各种有用的物品。',
        '需要治疗药水吗？它们能在关键时刻救你一命。',
        '看看这些武器，它们能大幅提升你的战斗力。'
      ]
    }
  ];
}

export const defaultSettings = {
  graphicsQuality: 'medium' as const,
  resolution: '1080p' as const,
  fpsLimit: 60 as const,
  masterVolume: 0.7,
  musicVolume: 0.5,
  sfxVolume: 0.7,
  ambientVolume: 0.4,
  showDamageNumbers: true,
  showMinimap: true,
  touchControlsEnabled: false,
  mapControlMode: 'auto' as const
};

export const defaultStarPower = {
  basePower: 0,
  maxBasePower: 1000,
  purity: 0,
  purityGrade: 'common' as const,
  elements: {}
};
