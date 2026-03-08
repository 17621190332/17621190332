const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8001';

function getHeaders(): Record<string, string> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  const token = localStorage.getItem('token');
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}

async function request(path: string, options: RequestInit = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { ...getHeaders(), ...(options.headers as Record<string, string> || {}) },
  });
  const data = await res.json();
  if (!res.ok) {
    if (res.status === 401) {
      localStorage.clear();
      window.location.reload();
    }
    throw new Error(data.detail || '请求失败');
  }
  return data;
}

export const api = {
  // Auth
  register: (username: string, password: string) =>
    request('/api/auth/register', { method: 'POST', body: JSON.stringify({ username, password }) }),
  login: (username: string, password: string) =>
    request('/api/auth/login', { method: 'POST', body: JSON.stringify({ username, password }) }),

  // Character
  createCharacter: (name: string, race: string, class_type: string, faction: string) =>
    request('/api/game/character/create', { method: 'POST', body: JSON.stringify({ name, race, class_type, faction }) }),
  getCharacter: () => request('/api/game/character'),
  moveCharacter: (zone: string, x?: number, y?: number) =>
    request('/api/game/character/move', { method: 'POST', body: JSON.stringify({ zone, x: x || 0, y: y || 0 }) }),
  allocateTalent: (branch: string, points: number) =>
    request('/api/game/character/talent', { method: 'POST', body: JSON.stringify({ branch, points }) }),
  healCharacter: () => request('/api/game/character/heal', { method: 'POST' }),
  reviveCharacter: () => request('/api/game/character/revive', { method: 'POST' }),
  deleteCharacter: () => request('/api/game/character/delete', { method: 'POST' }),

  // Game Data
  getRaces: () => request('/api/game/data/races'),
  getClasses: () => request('/api/game/data/classes'),
  getZones: () => request('/api/game/data/zones'),
  getFactions: () => request('/api/game/data/factions'),
  getShop: () => request('/api/game/data/shop'),
  getPvpRanks: () => request('/api/game/data/pvp_ranks'),

  // Combat
  battle: (target_name: string, zone: string) =>
    request('/api/game/combat/battle', { method: 'POST', body: JSON.stringify({ target_name, zone }) }),
  dungeonBattle: (dungeon_id: string) =>
    request('/api/game/combat/dungeon', { method: 'POST', body: JSON.stringify({ dungeon_id }) }),
  pvpBattle: (arena_type: string) =>
    request('/api/game/combat/pvp', { method: 'POST', body: JSON.stringify({ arena_type }) }),
  getBattleLogs: () => request('/api/game/combat/battle_logs'),
  getPvpRecords: () => request('/api/game/combat/pvp_records'),
  
  // Dungeon System
  getDungeons: () => request('/api/dungeon/list'),
  startDungeon: (dungeonId: string) =>
    request('/api/dungeon/start', { method: 'POST', body: JSON.stringify({ dungeon_id: dungeonId }) }),
  bossBattleTurn: (sessionId: number, action: string, skillId?: string) =>
    request('/api/dungeon/battle/turn', { method: 'POST', body: JSON.stringify({ session_id: sessionId, action, skill_id: skillId }) }),

  // Equipment
  getEquipment: () => request('/api/game/equipment'),
  equipItem: (equipment_id: number, action: string) =>
    request('/api/game/equipment/equip', { method: 'POST', body: JSON.stringify({ equipment_id, action }) }),
  enhanceEquipment: (equipment_id: number) =>
    request('/api/game/equipment/enhance', { method: 'POST', body: JSON.stringify({ equipment_id }) }),
  sellEquipment: (equipment_id: number) =>
    request(`/api/game/equipment/sell/${equipment_id}`, { method: 'POST' }),

  // Inventory
  getInventory: () => request('/api/game/inventory'),
  buyItem: (item_name: string, quantity: number) =>
    request('/api/game/inventory/buy', { method: 'POST', body: JSON.stringify({ item_name, quantity }) }),
  useItem: (item_id: number) =>
    request('/api/game/inventory/use', { method: 'POST', body: JSON.stringify({ item_id }) }),

  // Pets
  getPets: () => request('/api/game/pets'),
  capturePet: () => request('/api/game/pets/capture', { method: 'POST' }),
  petAction: (pet_id: number, action: string, data?: string) =>
    request('/api/game/pets/action', { method: 'POST', body: JSON.stringify({ pet_id, action, data }) }),

  // Mounts
  getMounts: () => request('/api/game/mounts'),
  mountAction: (mount_id: number, action: string) =>
    request('/api/game/mounts/action', { method: 'POST', body: JSON.stringify({ mount_id, action }) }),

  // Quests
  getQuests: () => request('/api/game/quests'),
  acceptQuest: (quest_id: string) =>
    request('/api/game/quests/accept', { method: 'POST', body: JSON.stringify({ quest_id, action: 'accept' }) }),
  completeQuest: (quest_id: string) =>
    request('/api/game/quests/complete', { method: 'POST', body: JSON.stringify({ quest_id, action: 'complete' }) }),
  abandonQuest: (quest_id: string) =>
    request('/api/game/quests/abandon', { method: 'POST', body: JSON.stringify({ quest_id, action: 'abandon' }) }),

  // Skills
  getSkills: () => request('/api/game/skills'),

  // Social
  getFriends: () => request('/api/game/friends'),
  friendAction: (action: string, target_name: string) =>
    request('/api/game/friends/action', { method: 'POST', body: JSON.stringify({ action, target_name }) }),
  getGuild: () => request('/api/game/guild'),
  createGuild: (name: string) =>
    request('/api/game/guild/create', { method: 'POST', body: JSON.stringify({ name }) }),
  listGuilds: () => request('/api/game/guild/list'),
  joinGuild: (target_name: string) =>
    request('/api/game/guild/join', { method: 'POST', body: JSON.stringify({ action: 'join', target_name }) }),
  leaveGuild: () => request('/api/game/guild/leave', { method: 'POST' }),
  sendChat: (channel: string, content: string) =>
    request('/api/game/chat/send', { method: 'POST', body: JSON.stringify({ channel, content }) }),
  getChat: (channel: string) => request(`/api/game/chat/${channel}`),

  // Leaderboard
  getLevelLeaderboard: () => request('/api/game/leaderboard/level'),
  getPvpLeaderboard: () => request('/api/game/leaderboard/pvp'),
};
