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

const DEFAULT_RACES = {
  human: { name: '人类', description: '均衡发展的种族', bonuses: { hp: 50, attack: 5 } },
  elf: { name: '精灵', description: '擅长魔法的种族', bonuses: { mp: 30, magic_attack: 10 } },
  dwarf: { name: '矮人', description: '坚韧的种族', bonuses: { defense: 10, hp: 100 } },
  orc: { name: '兽人', description: '力量强大的种族', bonuses: { attack: 15, hp: 80 } },
  celestial: { name: '天族', description: '神秘的种族', bonuses: { magic_attack: 15, mp: 50 } },
};

const DEFAULT_CLASSES = {
  warrior: { name: '战士', description: '近战物理输出', talent_branches: ['狂暴', '防护', '武器'], base_stats: { hp: 150, attack: 15 } },
  mage: { name: '法师', description: '远程魔法输出', talent_branches: ['火焰', '冰霜', '奥术'], base_stats: { mp: 100, magic_attack: 20 } },
  ranger: { name: '游侠', description: '远程物理输出', talent_branches: ['射击', '生存', '野兽'], base_stats: { attack: 12, speed: 10 } },
  priest: { name: '牧师', description: '治疗辅助', talent_branches: ['神圣', '暗影', '戒律'], base_stats: { mp: 80, magic_attack: 15 } },
  swordsman: { name: '剑客', description: '剑术大师', talent_branches: ['剑气', '剑意', '剑心'], base_stats: { attack: 18, speed: 8 } },
  daoist: { name: '道士', description: '道家修行者', talent_branches: ['符咒', '炼丹', '阵法'], base_stats: { mp: 90, magic_attack: 18 } },
};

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

const DEFAULT_FACTIONS = {
  human_faction: { name: '人族联盟', description: '人类主导的联盟' },
  elf_faction: { name: '精灵议会', description: '精灵的神秘组织' },
  dwarf_faction: { name: '矮人王国', description: '矮人的地下王国' },
  celestial_faction: { name: '天界使者', description: '来自天界的使者' },
};

const DEFAULT_SHOP = [
  { name: '生命药水', effect: '恢复100HP', price: 50 },
  { name: '魔法药水', effect: '恢复50MP', price: 40 },
  { name: '高级生命药水', effect: '恢复500HP', price: 200 },
  { name: '高级魔法药水', effect: '恢复200MP', price: 150 },
  { name: '传送卷轴', effect: '传送到指定地点', price: 100 },
  { name: '经验卷轴', effect: '增加50%经验1小时', price: 500 },
];

const DEFAULT_DUNGEONS = [
  { id: 'd1', name: '幽暗洞穴', level_req: 10, players: 1, difficulty: 'normal', boss_count: 1, rewards: ['铁剑', '生命药水x5'] },
  { id: 'd2', name: '恶魔城堡', level_req: 25, players: 3, difficulty: 'hard', boss_count: 3, rewards: ['精钢剑', '魔法药水x10'] },
  { id: 'd3', name: '龙之巢穴', level_req: 40, players: 5, difficulty: 'heroic', boss_count: 5, rewards: ['龙鳞剑', '传说宝石'] },
  { id: 'd4', name: '天界试炼', level_req: 55, players: 10, difficulty: 'legendary', boss_count: 7, rewards: ['神器碎片', '星核x100'] },
];

let localCharacter = { ...DEFAULT_CHARACTER };
let localEquipment: any[] = [
  { id: 1, name: '新手剑', slot: 'weapon', quality: 'common', attack_bonus: 20, equipped: true, enhance_level: 0 },
  { id: 2, name: '布甲', slot: 'armor', quality: 'common', defense_bonus: 15, equipped: true, enhance_level: 0 },
  { id: 3, name: '精钢剑', slot: 'weapon', quality: 'rare', attack_bonus: 50, equipped: false, enhance_level: 2 },
  { id: 4, name: '龙鳞甲', slot: 'armor', quality: 'epic', defense_bonus: 80, hp_bonus: 200, equipped: false, enhance_level: 1 },
];
let localInventory: any[] = [
  { id: 1, item_name: '生命药水', item_type: 'consumable', quantity: 20, description: '恢复100HP' },
  { id: 2, item_name: '魔法药水', item_type: 'consumable', quantity: 15, description: '恢复50MP' },
  { id: 3, item_name: '传送卷轴', item_type: 'consumable', quantity: 5, description: '传送到指定地点' },
];
let localPets: any[] = [
  { id: 1, name: '小火龙', species: 'dragon', quality: 'rare', level: 25, attack_bonus: 50, defense_bonus: 30, is_active: true },
  { id: 2, name: '白虎', species: 'tiger', quality: 'epic', level: 30, attack_bonus: 80, defense_bonus: 40, is_active: false },
];
let localMounts: any[] = [
  { id: 1, name: '白马', category: 'horse', quality: 'common', speed_bonus: 50, is_active: true },
  { id: 2, name: '飞剑', category: 'flying', quality: 'rare', speed_bonus: 100, is_active: false },
];
let localQuests: any = {
  main: [
    { quest_id: 'q1', name: '初入江湖', description: '完成第一次战斗', level_req: 1, rewards: { exp: 100, gold: 50 } },
    { quest_id: 'q2', name: '修炼之路', description: '达到10级', level_req: 1, rewards: { exp: 500, gold: 200 } },
  ],
  side: [
    { quest_id: 'q3', name: '收集材料', description: '收集10个草药', level_req: 5, rewards: { exp: 200, gold: 100 } },
  ],
  daily: [
    { quest_id: 'q4', name: '每日修炼', description: '击败5只怪物', level_req: 1, rewards: { exp: 300, gold: 150 } },
  ],
  active: [],
};
let localSkills: any[] = [
  { id: 1, skill_name: '基础攻击', level: 1, type: 'active', damage: 50, cost: 0, cooldown: 0 },
  { id: 2, skill_name: '剑气斩', level: 3, type: 'active', damage: 150, cost: 20, cooldown: 5 },
  { id: 3, skill_name: '御剑术', level: 5, type: 'active', damage: 300, cost: 50, cooldown: 10 },
  { id: 4, skill_name: '剑心通明', level: 2, type: 'passive', damage: 0, cost: 0, cooldown: 0 },
];
let localFriends: any[] = [
  { id: 1, name: 'Player1', level: 45, is_online: true },
  { id: 2, name: 'Player2', level: 38, is_online: false },
];
let localPvpRecords: any[] = [
  { id: 1, result: 'victory', opponent_name: 'Warrior99', rating_change: 15, arena_rating: 1800 },
  { id: 2, result: 'defeat', opponent_name: 'MageKing', rating_change: -10, arena_rating: 1785 },
];
let localLeaderboard: any[] = [
  { name: 'Admin', level: 50, class_type: 'swordsman' },
  { name: 'TopPlayer', level: 55, class_type: 'mage' },
  { name: 'ProGamer', level: 52, class_type: 'warrior' },
];

function generateBattleLog(char: any, monster: any): string[] {
  const logs: string[] = [];
  let charHp = char.hp;
  let monsterHp = monster.hp;
  
  logs.push(`⚔️ 战斗开始！${char.name} VS ${monster.name}`);
  
  let round = 1;
  while (charHp > 0 && monsterHp > 0 && round < 20) {
    const charDmg = Math.max(1, char.attack - monster.defense + Math.floor(Math.random() * 50));
    const isCrit = Math.random() < char.crit_rate;
    const finalDmg = isCrit ? Math.floor(charDmg * char.crit_damage) : charDmg;
    
    monsterHp -= finalDmg;
    logs.push(`回合${round}: ${char.name} 攻击 ${monster.name}，${isCrit ? '暴击！' : ''}造成 ${finalDmg} 伤害`);
    
    if (monsterHp <= 0) {
      logs.push(`🎉 战斗胜利！击败了 ${monster.name}`);
      logs.push(`💰 获得 ${monster.exp} 经验，${monster.gold} 金币`);
      break;
    }
    
    const monsterDmg = Math.max(1, monster.attack - char.defense + Math.floor(Math.random() * 30));
    charHp -= monsterDmg;
    logs.push(`回合${round}: ${monster.name} 攻击 ${char.name}，造成 ${monsterDmg} 伤害`);
    
    if (charHp <= 0) {
      logs.push(`💀 战斗失败！${char.name} 被击败了`);
      break;
    }
    
    round++;
  }
  
  return logs;
}

export const localApi = {
  register: async () => ({ access_token: 'local_token', user_id: 1, username: 'Admin' }),
  login: async () => ({ access_token: 'local_token', user_id: 1, username: 'Admin' }),
  
  createCharacter: async (name: string, race: string, class_type: string, faction: string) => {
    localCharacter = { ...DEFAULT_CHARACTER, name, race, class_type, faction };
    return localCharacter;
  },
  
  getCharacter: async () => localCharacter,
  
  moveCharacter: async (zone: string) => {
    localCharacter.current_zone = zone;
    return localCharacter;
  },
  
  allocateTalent: async (branch: string, points: number) => {
    return { message: `分配了 ${points} 点到 ${branch}` };
  },
  
  healCharacter: async () => {
    localCharacter.hp = localCharacter.max_hp;
    localCharacter.mp = localCharacter.max_mp;
    return { message: '已完全恢复' };
  },
  
  reviveCharacter: async () => {
    localCharacter.hp = Math.floor(localCharacter.max_hp * 0.5);
    localCharacter.mp = Math.floor(localCharacter.max_mp * 0.5);
    return { message: '角色已复活' };
  },
  
  getRaces: async () => DEFAULT_RACES,
  getClasses: async () => DEFAULT_CLASSES,
  getZones: async () => DEFAULT_ZONES,
  getFactions: async () => DEFAULT_FACTIONS,
  getShop: async () => DEFAULT_SHOP,
  
  battle: async (target_name: string, zone: string) => {
    const zoneData = DEFAULT_ZONES[zone as keyof typeof DEFAULT_ZONES];
    const monster = zoneData?.monsters?.find((m: any) => m.name === target_name) || {
      name: target_name, level: 10, hp: 200, attack: 30, defense: 10, exp: 50, gold: 25
    };
    
    const logs = generateBattleLog(localCharacter, monster);
    const victory = logs.some(l => l.includes('胜利'));
    
    if (victory) {
      localCharacter.exp += monster.exp;
      localCharacter.gold += monster.gold;
      
      const expNeeded = Math.floor(100 * Math.pow(localCharacter.level + 1, 1.8));
      let leveledUp = false;
      while (localCharacter.exp >= expNeeded) {
        localCharacter.level++;
        localCharacter.max_hp += 50;
        localCharacter.max_mp += 20;
        localCharacter.attack += 5;
        localCharacter.defense += 3;
        localCharacter.hp = localCharacter.max_hp;
        localCharacter.mp = localCharacter.max_mp;
        leveledUp = true;
      }
      
      return { battle_log: logs, leveled_up: leveledUp, new_level: localCharacter.level };
    } else {
      localCharacter.hp = 0;
      return { battle_log: logs, leveled_up: false };
    }
  },
  
  dungeonBattle: async (dungeon_id: string) => {
    const dungeon = DEFAULT_DUNGEONS.find(d => d.id === dungeon_id);
    const logs = [`🏰 进入副本：${dungeon?.name || '未知副本'}`, '⚔️ 激烈战斗中...', '🎉 副本通关！'];
    localCharacter.exp += 500;
    return { battle_log: logs, cleared: true, exp_gained: 500 };
  },
  
  pvpBattle: async (arena_type: string) => {
    const victory = Math.random() > 0.4;
    const logs = [
      `⚔️ ${arena_type} 竞技开始！`,
      victory ? '🎉 竞技胜利！' : '💀 竞技失败...',
    ];
    const ratingChange = victory ? Math.floor(Math.random() * 20) + 10 : -(Math.floor(Math.random() * 15) + 5);
    localCharacter.pvp_rating += ratingChange;
    return { battle_log: logs, result: victory ? 'victory' : 'defeat', rating_change: ratingChange };
  },
  
  getPvpRecords: async () => localPvpRecords,
  
  getDungeons: async () => DEFAULT_DUNGEONS,
  
  getEquipment: async () => localEquipment,
  
  equipItem: async (equipment_id: number, action: string) => {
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
  
  enhanceEquipment: async (equipment_id: number) => {
    const item = localEquipment.find(e => e.id === equipment_id);
    if (item) {
      item.enhance_level = (item.enhance_level || 0) + 1;
      item.attack_bonus = (item.attack_bonus || 0) + 5;
      item.defense_bonus = (item.defense_bonus || 0) + 5;
    }
    return { message: `强化成功！当前等级 +${item?.enhance_level}` };
  },
  
  sellEquipment: async (equipment_id: number) => {
    const index = localEquipment.findIndex(e => e.id === equipment_id);
    if (index > -1) {
      localCharacter.gold += 100;
      localEquipment.splice(index, 1);
    }
    return { message: '出售成功，获得100金币' };
  },
  
  getInventory: async () => localInventory,
  
  buyItem: async (item_name: string, quantity: number) => {
    const shopItem = DEFAULT_SHOP.find(s => s.name === item_name);
    if (shopItem) {
      localCharacter.gold -= shopItem.price * quantity;
      const existing = localInventory.find(i => i.item_name === item_name);
      if (existing) {
        existing.quantity += quantity;
      } else {
        localInventory.push({ id: Date.now(), item_name, item_type: 'consumable', quantity, description: shopItem.effect });
      }
    }
    return { message: `购买了 ${item_name} x${quantity}` };
  },
  
  useItem: async (item_id: number) => {
    const item = localInventory.find(i => i.id === item_id);
    if (item) {
      item.quantity--;
      if (item.quantity <= 0) {
        localInventory = localInventory.filter(i => i.id !== item_id);
      }
      if (item.item_name.includes('生命')) localCharacter.hp = Math.min(localCharacter.max_hp, localCharacter.hp + 100);
      if (item.item_name.includes('魔法')) localCharacter.mp = Math.min(localCharacter.max_mp, localCharacter.mp + 50);
    }
    return { message: `使用了 ${item?.item_name}` };
  },
  
  getPets: async () => localPets,
  capturePet: async () => {
    const newPet = {
      id: Date.now(),
      name: `宠物${localPets.length + 1}`,
      species: 'random',
      quality: ['common', 'uncommon', 'rare', 'epic'][Math.floor(Math.random() * 4)],
      level: Math.floor(Math.random() * 20) + 10,
      attack_bonus: Math.floor(Math.random() * 50) + 20,
      defense_bonus: Math.floor(Math.random() * 30) + 10,
      is_active: false,
    };
    localPets.push(newPet);
    return { message: `捕捉到了 ${newPet.name}！` };
  },
  petAction: async (pet_id: number, action: string) => {
    const pet = localPets.find(p => p.id === pet_id);
    if (pet) {
      if (action === 'activate') {
        localPets.forEach(p => p.is_active = false);
        pet.is_active = true;
      } else if (action === 'release') {
        localPets = localPets.filter(p => p.id !== pet_id);
      }
    }
    return { message: `宠物${action}成功` };
  },
  
  getMounts: async () => localMounts,
  mountAction: async (mount_id: number, action: string) => {
    const mount = localMounts.find(m => m.id === mount_id);
    if (mount) {
      if (action === 'activate') {
        localMounts.forEach(m => m.is_active = false);
        mount.is_active = true;
      } else if (action === 'deactivate') {
        mount.is_active = false;
      }
    }
    return { message: action === 'activate' ? '骑乘成功' : '下马成功' };
  },
  
  getQuests: async () => localQuests,
  acceptQuest: async (quest_id: string) => {
    const allQuests = [...(localQuests.main || []), ...(localQuests.side || []), ...(localQuests.daily || [])];
    const quest = allQuests.find(q => q.quest_id === quest_id);
    if (quest && !localQuests.active?.find((q: any) => q.quest_id === quest_id)) {
      localQuests.active = localQuests.active || [];
      localQuests.active.push({ ...quest, progress: { kills: { current: 0, required: 5 } } });
    }
    return { message: '任务已接取' };
  },
  completeQuest: async (quest_id: string) => {
    const quest = localQuests.active?.find((q: any) => q.quest_id === quest_id);
    if (quest) {
      localCharacter.exp += quest.rewards?.exp || 0;
      localCharacter.gold += quest.rewards?.gold || 0;
      localQuests.active = localQuests.active?.filter((q: any) => q.quest_id !== quest_id);
    }
    return { message: '任务完成！获得奖励' };
  },
  abandonQuest: async (quest_id: string) => {
    localQuests.active = localQuests.active?.filter((q: any) => q.quest_id !== quest_id);
    return { message: '任务已放弃' };
  },
  
  getSkills: async () => localSkills,
  
  getFriends: async () => localFriends,
  friendAction: async (action: string, target_name: string) => {
    if (action === 'add') {
      localFriends.push({ id: Date.now(), name: target_name, level: Math.floor(Math.random() * 50) + 1, is_online: true });
    } else if (action === 'remove') {
      localFriends = localFriends.filter(f => f.name !== target_name);
    }
    return { message: action === 'add' ? '好友添加成功' : '好友已删除' };
  },
  
  getGuild: async () => ({ guild: { name: '星穹阁', level: 5, member_count: 50, max_members: 100, leader: 'Admin' }, my_role: 'leader' }),
  createGuild: async (_name: string) => ({ message: '公会创建成功' }),
  
  sendChat: async (_channel: string, _content: string) => ({ message: '发送成功' }),
  getChat: async (_channel: string) => [
    { sender_name: '系统', content: '欢迎来到艾瑟兰！' },
    { sender_name: 'Player1', content: '大家好！' },
  ],
  
  getLevelLeaderboard: async () => localLeaderboard,
  getPvpLeaderboard: async () => localLeaderboard,
};
