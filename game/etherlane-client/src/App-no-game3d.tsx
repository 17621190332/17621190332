import { useState, useEffect, useCallback, useRef } from 'react';
import { api } from './lib/api';
import { audioManager } from './AudioManager';
import CharacterSelect from './CharacterSelect';
import { WorldMapVisualization } from './components';

/* eslint-disable @typescript-eslint/no-explicit-any */

type GameView = 'login' | 'create_character' | 'game';
type GameTab = 'world' | 'combat' | 'equipment' | 'inventory' | 'quests' | 'pets' | 'skills' | 'social' | 'pvp' | 'dungeon' | 'shop' | 'leaderboard';

const QUALITY_COLORS: Record<string, string> = {
  common: '#FFFFFF', uncommon: '#1EFF00', rare: '#0070DD',
  epic: '#A335EE', legendary: '#FF8000', artifact: '#E6CC80'
};
const QUALITY_NAMES: Record<string, string> = {
  common: '普通', uncommon: '优秀', rare: '精良',
  epic: '史诗', legendary: '传说', artifact: '神器'
};

function App() {
  const [view, setView] = useState<GameView>('login');
  const [tab, setTab] = useState<GameTab>('world');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  // Game data
  const [character, setCharacter] = useState<any>(null);
  const [races, setRaces] = useState<any>({});
  const [classes, setClasses] = useState<any>({});
  const [zones, setZones] = useState<any>({});
  const [factions, setFactions] = useState<any>({});

  // Creation form
  const [charName, setCharName] = useState('');
  const [selectedRace, setSelectedRace] = useState('human');
  const [selectedClass, setSelectedClass] = useState('warrior');
  const [selectedFaction, setSelectedFaction] = useState('human_faction');

  // Game state
  const [equipment, setEquipment] = useState<any[]>([]);
  const [inventory, setInventory] = useState<any[]>([]);
  const [pets, setPets] = useState<any[]>([]);
  const [mounts, setMounts] = useState<any[]>([]);
  const [quests, setQuests] = useState<any>({});
  const [skills, setSkills] = useState<any[]>([]);
  const [battleLog, setBattleLog] = useState<string[]>([]);
  const [friends, setFriends] = useState<any[]>([]);
  const [guild, setGuild] = useState<any>(null);
  const [chatMessages, setChatMessages] = useState<any[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [chatChannel, setChatChannel] = useState('world');
  const [shopItems, setShopItems] = useState<any[]>([]);
  const [dungeons, setDungeons] = useState<any[]>([]);
  const [pvpRecords, setPvpRecords] = useState<any[]>([]);
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const refreshingCharacterRef = useRef(false);

  const showMsg = (msg: string) => { 
    setMessage(msg); 
    setTimeout(() => setMessage(''), 3000);
    audioManager.play('success');
  };
  const showErr = (msg: string) => { 
    setError(msg); 
    setTimeout(() => setError(''), 3000); 
    audioManager.play('error');
  };

  const refreshCharacter = useCallback(async () => {
    if (refreshingCharacterRef.current) return;
    refreshingCharacterRef.current = true;
    try {
      const c = await api.getCharacter();
      setCharacter(c);
    } catch { /* no character yet */ } finally {
      refreshingCharacterRef.current = false;
    }
  }, []);

  const loadGameData = useCallback(async () => {
    try {
      const [r, cl, z, f] = await Promise.all([
        api.getRaces(), api.getClasses(), api.getZones(), api.getFactions()
      ]);
      setRaces(r); setClasses(cl); setZones(z); setFactions(f);
    } catch (e: any) { showErr(e.message); }
  }, []);

  const handleAuth = async (isRegister: boolean) => {
    if (!username || !password) { showErr('请输入用户名和密码'); return; }
    setLoading(true);
    try {
      const result = isRegister
        ? await api.register(username, password)
        : await api.login(username, password);
      
      if (!result.access_token) {
        throw new Error('登录失败：未收到访问令牌');
      }
      
      localStorage.setItem('token', result.access_token);
      localStorage.setItem('user_id', result.user_id);
      localStorage.setItem('username', result.username);
      
      await loadGameData();
      
      try {
        const c = await api.getCharacter();
        setCharacter(c);
        setView('game');
      } catch (e: any) {
        console.log('未找到角色，跳转到创建页面', e);
        setView('create_character');
      }
    } catch (e: any) { 
      console.error('认证错误:', e);
      showErr(e.message || '认证失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  const handleInteraction = () => {
    audioManager.resume();
  };

  const handleLoginClick = () => {
    audioManager.resume();
    audioManager.play('button_click');
    handleAuth(false);
  };

  const handleRegisterClick = () => {
    audioManager.resume();
    audioManager.play('button_click');
    handleAuth(true);
  };

  useEffect(() => {
    audioManager.init();
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      (async () => {
        try {
          await loadGameData();
          try {
            const c = await api.getCharacter();
            setCharacter(c);
            setView('game');
          } catch (e: any) {
            console.log('获取角色失败:', e);
            if (e.message?.includes('无效') || e.message?.includes('未授权')) {
              localStorage.clear();
              setView('login');
            } else {
              setView('create_character');
            }
          }
        } catch (e: any) {
          console.error('初始化错误:', e);
          showErr(e.message);
          localStorage.clear();
          setView('login');
        }
      })();
    }
  }, []);

  useEffect(() => {
    if (view === 'game' && !character && !refreshingCharacterRef.current) {
      refreshCharacter();
    }
  }, [view, character, refreshCharacter]);

  const handleCreateCharacter = async () => {
    if (!charName) { showErr('请输入角色名'); return; }
    setLoading(true);
    try {
      const c = await api.createCharacter(charName, selectedRace, selectedClass, selectedFaction);
      setCharacter(c);
      setView('game');
      showMsg('角色创建成功！');
    } catch (e: any) { showErr(e.message); }
    setLoading(false);
  };

  const handleLogout = () => {
    localStorage.clear();
    setCharacter(null);
    setView('login');
  };

  // Tab data loaders
  const loadTabData = async (t: GameTab) => {
    try {
      switch (t) {
        case 'equipment': setEquipment(await api.getEquipment()); break;
        case 'inventory': setInventory(await api.getInventory()); break;
        case 'pets': { setPets(await api.getPets()); setMounts(await api.getMounts()); break; }
        case 'quests': setQuests(await api.getQuests()); break;
        case 'skills': setSkills(await api.getSkills()); break;
        case 'social': {
          setFriends(await api.getFriends());
          setGuild((await api.getGuild()));
          setChatMessages(await api.getChat(chatChannel));
          break;
        }
        case 'shop': setShopItems(await api.getShop()); break;
        case 'dungeon': setDungeons(await api.getDungeons()); break;
        case 'pvp': setPvpRecords(await api.getPvpRecords()); break;
        case 'leaderboard': setLeaderboard(await api.getLevelLeaderboard()); break;
      }
    } catch (e: any) { showErr(e.message); }
  };

  const switchTab = (t: GameTab) => {
    audioManager.play('tab_switch');
    setTab(t);
    loadTabData(t);
  };

  // ============================================================
  // LOGIN VIEW
  // ============================================================
  if (view === 'login') {

    return (
      <div 
        className="min-h-screen flex items-center justify-center" 
        style={{ background: 'radial-gradient(ellipse at center, #1a1a3e 0%, #0a0a1a 70%)' }}
      >
        <div className="game-panel p-8 w-96">
          <h1 className="text-2xl font-bold text-center mb-2" style={{ color: '#8ac4ff', textShadow: '0 0 20px rgba(100,150,255,0.5)' }}>
            艾瑟兰：星穹纪元
          </h1>
          <p className="text-center text-sm mb-6 opacity-60">Etherlane: Starry Era</p>
          {error && <div className="bg-red-900/50 border border-red-500/50 rounded p-2 mb-4 text-sm text-red-300">{error}</div>}
          {message && <div className="bg-green-900/50 border border-green-500/50 rounded p-2 mb-4 text-sm text-green-300">{message}</div>}
          <input 
            className="w-full mb-3 p-2 rounded bg-gray-800 border border-gray-600 text-white" 
            placeholder="用户名" 
            value={username} 
            onChange={e => setUsername(e.target.value)} 
            onClick={handleInteraction}
          />
          <input 
            className="w-full mb-4 p-2 rounded bg-gray-800 border border-gray-600 text-white" 
            type="password" 
            placeholder="密码" 
            value={password} 
            onChange={e => setPassword(e.target.value)} 
            onKeyDown={e => {
              if (e.key === 'Enter') {
                audioManager.resume();
                handleAuth(false);
              }
            }}
            onClick={handleInteraction}
          />
          <div className="flex gap-3">
            <button 
              className="game-btn game-btn-primary flex-1" 
              onClick={handleLoginClick} 
              disabled={loading}
            >
              登录
            </button>
            <button 
              className="game-btn flex-1" 
              onClick={handleRegisterClick} 
              disabled={loading}
            >
              注册
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================
  // CHARACTER CREATION VIEW
  // ============================================================
  if (view === 'create_character') {
    const handleCharacterCreate = async (name: string, race: string, charClass: string, faction: string) => {
      setCharName(name);
      setSelectedRace(race);
      setSelectedClass(charClass);
      setSelectedFaction(faction);
      
      setLoading(true);
      try {
        const c = await api.createCharacter(name, race, charClass, faction);
        setCharacter(c);
        setView('game');
        showMsg('角色创建成功！');
      } catch (e: any) { showErr(e.message); }
      setLoading(false);
    };

    return (
      <CharacterSelect onCreate={handleCharacterCreate} />
    );
  }

  // ============================================================
  // MAIN GAME VIEW
  // ============================================================
  if (!character) {
    return <div className="min-h-screen flex items-center justify-center text-gray-400">加载中...</div>;
  }

  const currentZone = zones[character.current_zone] || {};
  const classInfo = classes[character.class_type] || {};
  const raceInfo = races[character.race] || {};
  const expNeeded = Math.floor(100 * Math.pow(character.level + 1, 1.8));

  const tabs: { key: GameTab; label: string }[] = [
    { key: 'world', label: '世界' },
    { key: 'combat', label: '战斗' },
    { key: 'quests', label: '任务' },
    { key: 'equipment', label: '装备' },
    { key: 'inventory', label: '背包' },
    { key: 'skills', label: '技能' },
    { key: 'pets', label: '宠物' },
    { key: 'dungeon', label: '副本' },
    { key: 'pvp', label: '竞技' },
    { key: 'shop', label: '商店' },
    { key: 'social', label: '社交' },
    { key: 'leaderboard', label: '排行' },
  ];

  return (
    <div className="h-screen flex flex-col" style={{ background: currentZone.bg_color || '#0a0a1a' }}>
      {/* Top bar - character info */}
      <div className="game-panel m-1 p-2 flex items-center gap-4 text-sm flex-shrink-0">
        <div className="flex items-center gap-2">
          <span className="font-bold" style={{ color: '#8ac4ff' }}>{character.name}</span>
          <span className="text-gray-400">Lv.{character.level}</span>
          <span className="text-gray-500">{raceInfo.name} {classInfo.name}</span>
        </div>
        <div className="flex-1 flex items-center gap-3">
          <div className="flex items-center gap-1 flex-1 max-w-48">
            <span className="text-red-400 text-xs w-6">HP</span>
            <div className="flex-1 h-3 bg-gray-800 rounded overflow-hidden">
              <div className="hp-bar" style={{ width: `${(character.hp / character.max_hp) * 100}%` }} />
            </div>
            <span className="text-xs text-gray-400 w-20 text-right">{character.hp}/{character.max_hp}</span>
          </div>
          <div className="flex items-center gap-1 flex-1 max-w-48">
            <span className="text-blue-400 text-xs w-6">MP</span>
            <div className="flex-1 h-3 bg-gray-800 rounded overflow-hidden">
              <div className="mp-bar" style={{ width: `${(character.mp / character.max_mp) * 100}%` }} />
            </div>
            <span className="text-xs text-gray-400 w-20 text-right">{character.mp}/{character.max_mp}</span>
          </div>
          <div className="flex items-center gap-1 flex-1 max-w-48">
            <span className="text-yellow-400 text-xs w-6">EXP</span>
            <div className="flex-1 h-3 bg-gray-800 rounded overflow-hidden">
              <div className="exp-bar" style={{ width: `${(character.exp / expNeeded) * 100}%` }} />
            </div>
            <span className="text-xs text-gray-400 w-16 text-right">{character.exp}/{expNeeded}</span>
          </div>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <span className="text-yellow-500">金币: {character.gold}</span>
          <span className="text-purple-400">星核: {character.star_core_fragments}</span>
          {character.hp <= 0 && (
            <button className="game-btn game-btn-success text-xs py-1 px-2" 
              onClick={async () => { 
                try { 
                  await api.reviveCharacter(); 
                  await refreshCharacter(); 
                  showMsg('角色已复活！'); 
                } catch (e: any) { 
                  showErr(e.message); 
                } 
              }}>
              复活
            </button>
          )}
          {character.hp > 0 && (
            <button className="game-btn text-xs py-1 px-2" 
              onClick={() => { api.healCharacter().then(() => refreshCharacter()); showMsg('已恢复'); }}>
              回复
            </button>
          )}
          <button className="game-btn game-btn-warning text-xs py-1 px-2" 
            onClick={async () => {
              if (confirm('确定要删除角色吗？此操作不可恢复！')) {
                try {
                  await api.deleteCharacter();
                  setCharacter(null);
                  setView('create_character');
                  showMsg('角色已删除');
                } catch (e: any) {
                  showErr(e.message);
                }
              }
            }}>
            删除角色
          </button>
          <button className="game-btn game-btn-danger text-xs py-1 px-2" onClick={handleLogout}>退出</button>
        </div>
      </div>

      {/* Notifications */}
      {error && <div className="mx-1 bg-red-900/50 border border-red-500/50 rounded p-2 text-sm text-red-300">{error}</div>}
      {message && <div className="mx-1 bg-green-900/50 border border-green-500/50 rounded p-2 text-sm text-green-300">{message}</div>}

      {/* Navigation tabs */}
      <div className="flex gap-1 mx-1 mt-1 flex-shrink-0 overflow-x-auto">
        {tabs.map(t => (
          <button key={t.key} className={`game-btn text-xs py-1 px-3 whitespace-nowrap ${tab === t.key ? 'game-btn-primary' : ''}`}
            onClick={() => switchTab(t.key)}>
            {t.label}
          </button>
        ))}
      </div>

      {/* Main content */}
      <div className="flex-1 m-1 game-panel p-3 overflow-y-auto">
        {tab === 'world' && <WorldPanel character={character} zones={zones} currentZone={currentZone}
          onMove={async (zone: string) => { try { await api.moveCharacter(zone, 400, 300); await refreshCharacter(); showMsg(`已前往${zones[zone]?.name}`); } catch (e: any) { showErr(e.message); } }} />}

        {tab === 'combat' && <CombatPanel character={character} zones={zones} currentZone={currentZone} battleLog={battleLog}
          onBattle={async (monster: string) => {
            try {
              audioManager.play('sword_swing');
              const result = await api.battle(monster, character.current_zone);
              setBattleLog(result.battle_log || []);
              await refreshCharacter();
              if (result.leveled_up) {
                audioManager.play('level_up');
                showMsg(`升级到${result.new_level}级！`);
              }
            } catch (e: any) { showErr(e.message); }
          }} />}

        {tab === 'equipment' && <EquipmentPanel equipment={equipment}
          onEquip={async (id: number, action: string) => { 
            try { 
              audioManager.play(action === 'equip' ? 'equipment_equip' : 'equipment_unequip');
              await api.equipItem(id, action); 
              setEquipment(await api.getEquipment()); 
              await refreshCharacter(); 
              showMsg(action === 'equip' ? '装备成功' : '已卸下'); 
            } catch (e: any) { showErr(e.message); } 
          }}
          onEnhance={async (id: number) => { 
            try { 
              audioManager.play('equipment_enhance');
              const r = await api.enhanceEquipment(id); 
              showMsg(r.message); 
              setEquipment(await api.getEquipment()); 
              await refreshCharacter(); 
            } catch (e: any) { showErr(e.message); } 
          }}
          onSell={async (id: number) => { 
            try { 
              audioManager.play('item_drop');
              const r = await api.sellEquipment(id); 
              showMsg(r.message); 
              setEquipment(await api.getEquipment()); 
              await refreshCharacter(); 
            } catch (e: any) { showErr(e.message); } 
          }} />}

        {tab === 'inventory' && <InventoryPanel inventory={inventory}
          onUse={async (id: number) => { 
            try { 
              audioManager.play('item_use');
              const r = await api.useItem(id); 
              showMsg(r.message); 
              setInventory(await api.getInventory()); 
              await refreshCharacter(); 
            } catch (e: any) { showErr(e.message); } 
          }} />}

        {tab === 'quests' && <QuestPanel quests={quests}
          onAccept={async (id: string) => { 
            try { 
              audioManager.play('quest_accept');
              await api.acceptQuest(id); 
              showMsg('任务已接取'); 
              setQuests(await api.getQuests()); 
            } catch (e: any) { showErr(e.message); } 
          }}
          onComplete={async (id: string) => { 
            try { 
              audioManager.play('quest_complete');
              const r = await api.completeQuest(id); 
              showMsg(r.message); 
              setQuests(await api.getQuests()); 
              await refreshCharacter(); 
            } catch (e: any) { showErr(e.message); } 
          }}
          onAbandon={async (id: string) => { 
            try { 
              audioManager.play('warning');
              await api.abandonQuest(id); 
              showMsg('任务已放弃'); 
              setQuests(await api.getQuests()); 
            } catch (e: any) { showErr(e.message); } 
          }} />}

        {tab === 'pets' && <PetPanel pets={pets} mounts={mounts}
          onCapture={async () => { 
            try { 
              audioManager.play('pet_chirp');
              const r = await api.capturePet(); 
              showMsg(r.message); 
              setPets(await api.getPets()); 
            } catch (e: any) { showErr(e.message); } 
          }}
          onPetAction={async (id: number, action: string, data?: string) => { 
            try { 
              if (action === 'activate') audioManager.play('pet_happy');
              else if (action === 'feed') audioManager.play('item_consume');
              else if (action === 'release') audioManager.play('pet_sad');
              const r = await api.petAction(id, action, data); 
              showMsg(r.message); 
              setPets(await api.getPets()); 
            } catch (e: any) { showErr(e.message); } 
          }}
          onMountAction={async (id: number, action: string) => { 
            try { 
              audioManager.play('item_use');
              const r = await api.mountAction(id, action); 
              showMsg(r.message); 
              setMounts(await api.getMounts()); 
            } catch (e: any) { showErr(e.message); } 
          }} />}

        {tab === 'skills' && <SkillPanel skills={skills} character={character} classes={classes}
          onAllocateTalent={async (branch: string) => { try { const r = await api.allocateTalent(branch, 1); showMsg(r.message); await refreshCharacter(); } catch (e: any) { showErr(e.message); } }} />}

        {tab === 'dungeon' && <DungeonPanel dungeons={dungeons} character={character}
          onEnter={async (id: string) => {
            try {
              const r = await api.dungeonBattle(id);
              setBattleLog(r.battle_log || []);
              setTab('combat');
              await refreshCharacter();
              if (r.cleared) showMsg(`副本通关！获得${r.exp_gained}经验`);
              else showMsg('副本挑战失败...');
            } catch (e: any) { showErr(e.message); }
          }} />}

        {tab === 'pvp' && <PvpPanel pvpRecords={pvpRecords} character={character}
          onMatch={async (type: string) => {
            try {
              const r = await api.pvpBattle(type);
              setBattleLog(r.battle_log || []);
              setPvpRecords(await api.getPvpRecords());
              await refreshCharacter();
              showMsg(r.result === 'victory' ? `胜利！积分${r.new_rating}` : `失败...积分${r.new_rating}`);
            } catch (e: any) { showErr(e.message); }
          }} />}

        {tab === 'shop' && <ShopPanel items={shopItems}
          onBuy={async (name: string, qty: number) => { try { const r = await api.buyItem(name, qty); showMsg(r.message); await refreshCharacter(); } catch (e: any) { showErr(e.message); } }} />}

        {tab === 'social' && <SocialPanel friends={friends} guild={guild} chatMessages={chatMessages}
          chatInput={chatInput} setChatInput={setChatInput} chatChannel={chatChannel} setChatChannel={(ch: string) => { setChatChannel(ch); api.getChat(ch).then(setChatMessages); }}
          onSendChat={async () => { if (!chatInput) return; try { await api.sendChat(chatChannel, chatInput); setChatInput(''); setChatMessages(await api.getChat(chatChannel)); } catch (e: any) { showErr(e.message); } }}
          onCreateGuild={async (name: string) => { try { await api.createGuild(name); setGuild(await api.getGuild()); showMsg('公会创建成功'); } catch (e: any) { showErr(e.message); } }} />}

        {tab === 'leaderboard' && <LeaderboardPanel data={leaderboard} classes={classes} />}
      </div>
    </div>
  );
}

// ============================================================
// Sub-panels
// ============================================================
function WorldPanel({ character, zones, currentZone, onMove }: any) {
  const [playerPosition, setPlayerPosition] = useState({ x: 50, y: 60 });
  const [mapControlMode] = useState<'auto'>('auto');
  
  const formattedZones = Object.keys(zones).map(k => {
    const z = zones[k];
    return {
      id: k,
      name: z.name || k,
      nameCn: z.name || z.name_cn || k,
      levelRange: z.level_range || [1, 10],
      description: z.description || '',
      position: { x: Math.random() * 80 + 10, y: Math.random() * 80 + 10 },
      color: z.color || '#4a9eff',
      isUnlocked: character.level >= (z.level_range?.[0] || 1),
      npcs: z.npcs,
      resources: z.resources,
      enemies: z.monsters?.map((m: any) => m.name)
    };
  });
  
  return (
    <div className="flex flex-col gap-4 h-full">
      {/* 世界地图可视化 - 在上 */}
      <div className="flex-1 min-h-0">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-lg font-bold" style={{ color: currentZone.color || '#fff' }}>
            {currentZone.name || character.current_zone}
            <span className="text-sm text-gray-400 ml-2">Lv.{currentZone.level_range?.[0]}-{currentZone.level_range?.[1]}</span>
          </h2>
        </div>
        
        <div className="h-full">
          <WorldMapVisualization 
            zones={formattedZones}
            currentZone={character.current_zone}
            playerPosition={playerPosition}
            mapControlMode={mapControlMode}
            onZoneSelect={onMove}
            onPlayerMove={(x: number, y: number) => setPlayerPosition({ x, y })}
          />
        </div>
      </div>
    </div>
  );
}

function CombatPanel({ character, currentZone, battleLog, onBattle }: any) {
  const monsters = currentZone.monsters || [];
  const isDead = character.hp <= 0;
  return (
    <div className="flex gap-3 h-full">
      <div className="w-1/3">
        <h3 className="text-sm font-bold mb-2 text-gray-300">{currentZone.name} - 怪物列表</h3>
        {isDead && (
          <div className="bg-red-900/50 border border-red-500/50 rounded p-3 mb-3 text-sm text-red-300">
            角色已死亡！请先复活再战斗。
          </div>
        )}
        {monsters.length === 0 ? (
          <p className="text-xs text-gray-500">该区域没有怪物</p>
        ) : (
          <div className="space-y-1">
            {monsters.map((m: any, i: number) => (
              <div key={i} className="flex items-center gap-2 p-2 rounded bg-gray-800/50 hover:bg-gray-700/50">
                <div className="flex-1">
                  <div className="text-sm font-bold" style={{ color: m.type === 'boss' ? '#FF8000' : m.type === 'elite' ? '#A335EE' : m.type === 'world_boss' ? '#E6CC80' : '#fff' }}>
                    {m.name} <span className="text-xs text-gray-400">Lv.{m.level}</span>
                  </div>
                  <div className="text-xs text-gray-500">HP:{m.hp} 攻:{m.attack} 防:{m.defense}</div>
                  <div className="text-xs text-yellow-400">经验:{m.exp} 金币:{m.gold}</div>
                </div>
                <button 
                  className="game-btn game-btn-danger text-xs py-1" 
                  onClick={() => onBattle(m.name)}
                  disabled={isDead}
                  style={{ opacity: isDead ? 0.5 : 1 }}
                >
                  战斗
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="flex-1 flex flex-col">
        <h3 className="text-sm font-bold mb-2 text-gray-300">战斗记录</h3>
        <div className="flex-1 bg-gray-900/50 rounded p-2 overflow-y-auto text-xs space-y-1">
          {battleLog.length === 0 ? (
            <p className="text-gray-500">选择怪物开始战斗...</p>
          ) : (
            battleLog.map((log: string, i: number) => (
              <div key={i} className={log.includes('胜利') ? 'text-green-400' : log.includes('失败') ? 'text-red-400' : log.includes('暴击') ? 'text-yellow-400' : 'text-gray-300'}>
                {log}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

function EquipmentPanel({ equipment, onEquip, onEnhance, onSell }: any) {
  const equipped = equipment.filter((e: any) => e.equipped);
  const unequipped = equipment.filter((e: any) => !e.equipped);
  return (
    <div>
      <h3 className="text-sm font-bold mb-2 text-gray-300">已装备</h3>
      <div className="grid grid-cols-3 gap-2 mb-4">
        {equipped.map((e: any) => (
          <div key={e.id} className="p-2 rounded bg-gray-800/50 border border-gray-700">
            <div className="font-bold text-sm" style={{ color: QUALITY_COLORS[e.quality] || '#fff' }}>
              {e.name} {e.enhance_level > 0 && <span>+{e.enhance_level}</span>}
            </div>
            <div className="text-xs text-gray-400">{QUALITY_NAMES[e.quality]} | {e.slot}</div>
            <div className="text-xs mt-1">
              {e.attack_bonus > 0 && <span className="text-red-400 mr-2">攻+{e.attack_bonus}</span>}
              {e.defense_bonus > 0 && <span className="text-green-400 mr-2">防+{e.defense_bonus}</span>}
              {e.magic_attack_bonus > 0 && <span className="text-purple-400 mr-2">魔攻+{e.magic_attack_bonus}</span>}
              {e.hp_bonus > 0 && <span className="text-red-300 mr-2">HP+{e.hp_bonus}</span>}
              {e.speed_bonus > 0 && <span className="text-cyan-400 mr-2">速+{e.speed_bonus}</span>}
            </div>
            <div className="flex gap-1 mt-1">
              <button className="game-btn text-xs py-0 px-2" onClick={() => onEquip(e.id, 'unequip')}>卸下</button>
              <button className="game-btn game-btn-success text-xs py-0 px-2" onClick={() => onEnhance(e.id)}>强化</button>
            </div>
          </div>
        ))}
      </div>
      <h3 className="text-sm font-bold mb-2 text-gray-300">背包装备</h3>
      <div className="grid grid-cols-3 gap-2">
        {unequipped.map((e: any) => (
          <div key={e.id} className="p-2 rounded bg-gray-800/50 border border-gray-700">
            <div className="font-bold text-sm" style={{ color: QUALITY_COLORS[e.quality] || '#fff' }}>
              {e.name} {e.enhance_level > 0 && <span>+{e.enhance_level}</span>}
            </div>
            <div className="text-xs text-gray-400">{QUALITY_NAMES[e.quality]} | Lv.{e.level_req}</div>
            <div className="text-xs mt-1">
              {e.attack_bonus > 0 && <span className="text-red-400 mr-2">攻+{e.attack_bonus}</span>}
              {e.defense_bonus > 0 && <span className="text-green-400 mr-2">防+{e.defense_bonus}</span>}
              {e.magic_attack_bonus > 0 && <span className="text-purple-400 mr-2">魔攻+{e.magic_attack_bonus}</span>}
              {e.hp_bonus > 0 && <span className="text-red-300 mr-2">HP+{e.hp_bonus}</span>}
            </div>
            <div className="flex gap-1 mt-1">
              <button className="game-btn game-btn-primary text-xs py-0 px-2" onClick={() => onEquip(e.id, 'equip')}>装备</button>
              <button className="game-btn game-btn-danger text-xs py-0 px-2" onClick={() => onSell(e.id)}>出售</button>
            </div>
          </div>
        ))}
        {unequipped.length === 0 && <p className="text-xs text-gray-500 col-span-3">背包中没有装备</p>}
      </div>
    </div>
  );
}

function InventoryPanel({ inventory, onUse }: any) {
  return (
    <div>
      <h3 className="text-sm font-bold mb-2 text-gray-300">背包物品</h3>
      <div className="grid grid-cols-4 gap-2">
        {inventory.map((item: any) => (
          <div key={item.id} className="p-2 rounded bg-gray-800/50 border border-gray-700">
            <div className="text-sm font-bold">{item.item_name} <span className="text-xs text-gray-400">x{item.quantity}</span></div>
            <div className="text-xs text-gray-500">{item.description || item.item_type}</div>
            {item.item_type === 'consumable' && (
              <button className="game-btn game-btn-success text-xs py-0 px-2 mt-1" onClick={() => onUse(item.id)}>使用</button>
            )}
          </div>
        ))}
        {inventory.length === 0 && <p className="text-xs text-gray-500 col-span-4">背包为空</p>}
      </div>
    </div>
  );
}

function QuestPanel({ quests, onAccept, onComplete, onAbandon }: any) {
  return (
    <div>
      {quests.active?.length > 0 && (
        <>
          <h3 className="text-sm font-bold mb-2 text-yellow-400">进行中的任务</h3>
          <div className="space-y-2 mb-4">
            {quests.active.map((q: any) => (
              <div key={q.quest_id} className="p-2 rounded bg-gray-800/50 border border-yellow-700/30">
                <div className="flex items-center justify-between">
                  <div className="font-bold text-sm text-yellow-300">{q.name} <span className="text-xs text-gray-400">Lv.{q.level_req}</span></div>
                  <div className="flex gap-1">
                    <button className="game-btn game-btn-success text-xs py-0 px-2" onClick={() => onComplete(q.quest_id)}>完成</button>
                    <button className="game-btn game-btn-danger text-xs py-0 px-2" onClick={() => onAbandon(q.quest_id)}>放弃</button>
                  </div>
                </div>
                <p className="text-xs text-gray-400 mt-1">{q.description}</p>
                {q.progress && Object.entries(q.progress).map(([k, v]: any) => (
                  <div key={k} className="text-xs text-gray-300 mt-1">
                    {k}: {v.current}/{v.required} {v.current >= v.required ? '✓' : ''}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </>
      )}

      {quests.main?.length > 0 && (
        <>
          <h3 className="text-sm font-bold mb-2 text-orange-400">主线任务</h3>
          <div className="space-y-2 mb-4">
            {quests.main.map((q: any) => (
              <div key={q.quest_id} className="p-2 rounded bg-gray-800/50 border border-orange-700/30">
                <div className="flex items-center justify-between">
                  <div className="font-bold text-sm">{q.name} <span className="text-xs text-gray-400">Lv.{q.level_req}</span></div>
                  <button className="game-btn game-btn-primary text-xs py-0 px-2" onClick={() => onAccept(q.quest_id)}>接取</button>
                </div>
                <p className="text-xs text-gray-400 mt-1">{q.description}</p>
                <p className="text-xs text-yellow-400 mt-1">奖励: {q.rewards?.exp}经验 {q.rewards?.gold}金币</p>
              </div>
            ))}
          </div>
        </>
      )}

      {quests.side?.length > 0 && (
        <>
          <h3 className="text-sm font-bold mb-2 text-blue-400">支线任务</h3>
          <div className="space-y-2 mb-4">
            {quests.side.map((q: any) => (
              <div key={q.quest_id} className="p-2 rounded bg-gray-800/50 border border-blue-700/30">
                <div className="flex items-center justify-between">
                  <div className="font-bold text-sm">{q.name} <span className="text-xs text-gray-400">Lv.{q.level_req}</span></div>
                  <button className="game-btn text-xs py-0 px-2" onClick={() => onAccept(q.quest_id)}>接取</button>
                </div>
                <p className="text-xs text-gray-400 mt-1">{q.description}</p>
              </div>
            ))}
          </div>
        </>
      )}

      {quests.daily?.length > 0 && (
        <>
          <h3 className="text-sm font-bold mb-2 text-green-400">日常任务</h3>
          <div className="space-y-2">
            {quests.daily.map((q: any) => (
              <div key={q.quest_id} className="p-2 rounded bg-gray-800/50 border border-green-700/30">
                <div className="flex items-center justify-between">
                  <div className="font-bold text-sm">{q.name}</div>
                  <button className="game-btn text-xs py-0 px-2" onClick={() => onAccept(q.quest_id)}>接取</button>
                </div>
                <p className="text-xs text-gray-400 mt-1">{q.description}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function PetPanel({ pets, mounts, onCapture, onPetAction, onMountAction }: any) {
  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-sm font-bold text-gray-300">我的宠物</h3>
        <button className="game-btn game-btn-primary text-xs" onClick={onCapture}>捕捉宠物</button>
      </div>
      <div className="grid grid-cols-3 gap-2 mb-4">
        {pets.map((p: any) => (
          <div key={p.id} className={`p-2 rounded bg-gray-800/50 border ${p.is_active ? 'border-green-500' : 'border-gray-700'}`}>
            <div className="font-bold text-sm" style={{ color: QUALITY_COLORS[p.quality] || '#fff' }}>
              {p.name} <span className="text-xs text-gray-400">Lv.{p.level}</span>
              {p.is_active && <span className="text-xs text-green-400 ml-1">出战中</span>}
            </div>
            <div className="text-xs text-gray-500">{p.species} | {QUALITY_NAMES[p.quality]}</div>
            <div className="text-xs mt-1">
              <span className="text-red-400 mr-2">HP:{p.hp}</span>
              <span className="text-orange-400 mr-2">攻:{p.attack}</span>
              <span className="text-green-400 mr-2">防:{p.defense}</span>
              <span className="text-cyan-400">速:{p.speed}</span>
            </div>
            <div className="text-xs mt-1 text-purple-300">
              资质: 攻{p.aptitude_attack} 防{p.aptitude_defense} 速{p.aptitude_speed} HP{p.aptitude_hp}
            </div>
            <div className="flex gap-1 mt-1">
              {!p.is_active && <button className="game-btn text-xs py-0 px-2" onClick={() => onPetAction(p.id, 'activate')}>出战</button>}
              <button className="game-btn text-xs py-0 px-2" onClick={() => onPetAction(p.id, 'feed')}>喂养</button>
              <button className="game-btn game-btn-danger text-xs py-0 px-2" onClick={() => onPetAction(p.id, 'release')}>放生</button>
            </div>
          </div>
        ))}
        {pets.length === 0 && <p className="text-xs text-gray-500 col-span-3">暂无宠物，点击捕捉按钮开始冒险！</p>}
      </div>

      <h3 className="text-sm font-bold mb-2 text-gray-300">我的坐骑</h3>
      <div className="grid grid-cols-3 gap-2">
        {mounts.map((m: any) => (
          <div key={m.id} className={`p-2 rounded bg-gray-800/50 border ${m.is_active ? 'border-green-500' : 'border-gray-700'}`}>
            <div className="font-bold text-sm" style={{ color: QUALITY_COLORS[m.quality] || '#fff' }}>
              {m.name} {m.is_active && <span className="text-xs text-green-400">骑乘中</span>}
            </div>
            <div className="text-xs text-gray-500">{m.category} | 速度+{m.speed_bonus}</div>
            <div className="flex gap-1 mt-1">
              <button className="game-btn text-xs py-0 px-2" onClick={() => onMountAction(m.id, m.is_active ? 'deactivate' : 'activate')}>
                {m.is_active ? '下马' : '骑乘'}
              </button>
            </div>
          </div>
        ))}
        {mounts.length === 0 && <p className="text-xs text-gray-500 col-span-3">暂无坐骑</p>}
      </div>
    </div>
  );
}

function SkillPanel({ skills, character, classes, onAllocateTalent }: any) {
  const classData = classes[character.class_type] || {};
  const talentBranches = classData.talent_branches || [];
  const talentBuild = (() => { try { return JSON.parse(character.talent_build || '{}'); } catch { return {}; } })();

  return (
    <div>
      <h3 className="text-sm font-bold mb-2 text-gray-300">技能列表 ({classData.name})</h3>
      <div className="grid grid-cols-3 gap-2 mb-4">
        {skills.map((s: any) => (
          <div key={s.id || s.skill_id} className="p-2 rounded bg-gray-800/50 border border-blue-700/30">
            <div className="font-bold text-sm text-blue-300">{s.skill_name || s.name}</div>
            <div className="text-xs text-gray-400">Lv.{s.level} | {s.type === 'active' ? '主动' : '被动'}</div>
            {s.damage > 0 && <div className="text-xs text-red-400 mt-1">伤害: {s.damage}</div>}
            {s.cost > 0 && <div className="text-xs text-blue-400">消耗: {s.cost}</div>}
            {s.cooldown > 0 && <div className="text-xs text-gray-500">冷却: {s.cooldown}s</div>}
          </div>
        ))}
      </div>

      <h3 className="text-sm font-bold mb-2 text-gray-300">天赋系统 (剩余天赋点: <span className="text-yellow-400">{character.talent_points}</span>)</h3>
      <div className="grid grid-cols-3 gap-3">
        {talentBranches.map((branch: string) => (
          <div key={branch} className="p-3 rounded bg-gray-800/50 border border-purple-700/30">
            <div className="font-bold text-sm text-purple-300 mb-1">{branch}</div>
            <div className="text-xs text-gray-400 mb-2">已分配: {talentBuild[branch] || 0} 点</div>
            <button className="game-btn game-btn-primary text-xs" onClick={() => onAllocateTalent(branch)}
              disabled={character.talent_points <= 0}>
              分配天赋点
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function DungeonPanel({ dungeons, character, onEnter }: any) {
  return (
    <div>
      <h3 className="text-sm font-bold mb-2 text-gray-300">副本列表</h3>
      <div className="grid grid-cols-2 gap-3">
        {dungeons.map((d: any) => {
          const canEnter = character.level >= d.level_req;
          return (
            <div key={d.id} className={`p-3 rounded bg-gray-800/50 border ${canEnter ? 'border-orange-700/30' : 'border-gray-700 opacity-50'}`}>
              <div className="font-bold" style={{ color: d.difficulty === 'legendary' ? '#FF8000' : d.difficulty === 'heroic' ? '#A335EE' : d.difficulty === 'hard' ? '#0070DD' : '#fff' }}>
                {d.name}
              </div>
              <div className="text-xs text-gray-400 mt-1">
                等级要求: Lv.{d.level_req} | 人数: {d.players}人 | 难度: {d.difficulty}
              </div>
              <div className="text-xs text-gray-500 mt-1">BOSS: {d.boss_count}个</div>
              <div className="text-xs text-yellow-400 mt-1">掉落: {d.rewards?.join(', ')}</div>
              <button className="game-btn game-btn-danger text-xs mt-2" onClick={() => onEnter(d.id)} disabled={!canEnter}>
                {canEnter ? '进入副本' : `需要Lv.${d.level_req}`}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function PvpPanel({ pvpRecords, onMatch }: any) {
  const latestRating = pvpRecords.length > 0 ? pvpRecords[0].arena_rating : 1000;
  return (
    <div>
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-sm font-bold text-gray-300">PVP竞技场 (当前积分: <span className="text-yellow-400">{latestRating}</span>)</h3>
      </div>
      <div className="flex gap-3 mb-4">
        <button className="game-btn game-btn-danger" onClick={() => onMatch('1v1')}>1v1 竞技</button>
        <button className="game-btn game-btn-danger" onClick={() => onMatch('3v3')}>3v3 竞技</button>
        <button className="game-btn game-btn-danger" onClick={() => onMatch('5v5')}>5v5 竞技</button>
      </div>
      <h3 className="text-sm font-bold mb-2 text-gray-300">最近战绩</h3>
      <div className="space-y-1">
        {pvpRecords.map((r: any) => (
          <div key={r.id} className="flex items-center gap-3 p-2 rounded bg-gray-800/50 text-xs">
            <span className={r.result === 'victory' ? 'text-green-400 font-bold' : 'text-red-400 font-bold'}>
              {r.result === 'victory' ? '胜利' : '失败'}
            </span>
            <span className="text-gray-300">{r.opponent_name}</span>
            <span className={r.rating_change > 0 ? 'text-green-400' : 'text-red-400'}>
              {r.rating_change > 0 ? '+' : ''}{r.rating_change}
            </span>
            <span className="text-yellow-400">积分: {r.arena_rating}</span>
          </div>
        ))}
        {pvpRecords.length === 0 && <p className="text-xs text-gray-500">暂无对战记录</p>}
      </div>
    </div>
  );
}

function ShopPanel({ items, onBuy }: any) {
  return (
    <div>
      <h3 className="text-sm font-bold mb-2 text-gray-300">游戏商店</h3>
      <div className="grid grid-cols-3 gap-2">
        {items.map((item: any, i: number) => (
          <div key={i} className="p-2 rounded bg-gray-800/50 border border-gray-700">
            <div className="font-bold text-sm">{item.name}</div>
            <div className="text-xs text-gray-400">{item.effect}</div>
            <div className="flex items-center justify-between mt-1">
              <span className="text-xs text-yellow-400">{item.price} 金币</span>
              <div className="flex gap-1">
                <button className="game-btn text-xs py-0 px-2" onClick={() => onBuy(item.name, 1)}>x1</button>
                <button className="game-btn text-xs py-0 px-2" onClick={() => onBuy(item.name, 10)}>x10</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SocialPanel({ friends, guild, chatMessages, chatInput, setChatInput, chatChannel, setChatChannel, onSendChat, onCreateGuild }: any) {
  const [guildName, setGuildName] = useState('');
  const channels = ['world', 'faction', 'zone', 'guild', 'trade'];

  return (
    <div className="flex gap-3 h-full">
      <div className="w-1/3">
        <h3 className="text-sm font-bold mb-2 text-gray-300">好友列表 ({friends.length})</h3>
        <div className="space-y-1 mb-4">
          {friends.map((f: any) => (
            <div key={f.id} className="p-1 rounded bg-gray-800/50 text-xs">
              <span className="font-bold">{f.name}</span>
              <span className="text-gray-400 ml-1">Lv.{f.level}</span>
              <span className="text-purple-400 ml-1">{f.intimacy_level}</span>
            </div>
          ))}
          {friends.length === 0 && <p className="text-xs text-gray-500">暂无好友</p>}
        </div>

        <h3 className="text-sm font-bold mb-2 text-gray-300">公会</h3>
        {guild?.guild ? (
          <div className="p-2 rounded bg-gray-800/50 border border-yellow-700/30">
            <div className="font-bold text-yellow-300">{guild.guild.name}</div>
            <div className="text-xs text-gray-400">Lv.{guild.guild.level} | 人数: {guild.guild.member_count}/{guild.guild.max_members}</div>
            <div className="text-xs text-gray-400">会长: {guild.guild.leader}</div>
            <div className="text-xs text-gray-400">我的身份: {guild.my_role}</div>
          </div>
        ) : (
          <div>
            <input className="w-full p-1 rounded bg-gray-800 border border-gray-600 text-white text-xs mb-1" placeholder="公会名称" value={guildName} onChange={e => setGuildName(e.target.value)} />
            <button className="game-btn game-btn-primary text-xs w-full" onClick={() => { if (guildName) onCreateGuild(guildName); }}>创建公会 (1000金币)</button>
          </div>
        )}
      </div>

      <div className="flex-1 flex flex-col">
        <div className="flex gap-1 mb-2">
          {channels.map(ch => (
            <button key={ch} className={`game-btn text-xs py-0 px-2 ${chatChannel === ch ? 'game-btn-primary' : ''}`}
              onClick={() => setChatChannel(ch)}>
              {ch === 'world' ? '世界' : ch === 'faction' ? '阵营' : ch === 'zone' ? '区域' : ch === 'guild' ? '公会' : '交易'}
            </button>
          ))}
        </div>
        <div className="flex-1 bg-gray-900/50 rounded p-2 overflow-y-auto text-xs space-y-1 mb-2">
          {chatMessages.map((m: any, i: number) => (
            <div key={i}>
              <span className="text-blue-400 font-bold">[{m.sender_name}]</span>
              <span className="text-gray-300 ml-1">{m.content}</span>
            </div>
          ))}
          {chatMessages.length === 0 && <p className="text-gray-500">暂无消息</p>}
        </div>
        <div className="flex gap-1">
          <input className="flex-1 p-1 rounded bg-gray-800 border border-gray-600 text-white text-xs"
            placeholder="输入消息..." value={chatInput} onChange={e => setChatInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && onSendChat()} />
          <button className="game-btn game-btn-primary text-xs" onClick={onSendChat}>发送</button>
        </div>
      </div>
    </div>
  );
}

function LeaderboardPanel({ data, classes }: any) {
  return (
    <div>
      <h3 className="text-sm font-bold mb-2 text-gray-300">等级排行榜</h3>
      <div className="space-y-1">
        {data.map((c: any, i: number) => (
          <div key={i} className="flex items-center gap-3 p-2 rounded bg-gray-800/50 text-sm">
            <span className={`font-bold w-8 text-center ${i < 3 ? 'text-yellow-400' : 'text-gray-400'}`}>#{i + 1}</span>
            <span className="font-bold text-white">{c.name}</span>
            <span className="text-gray-400">Lv.{c.level}</span>
            <span className="text-blue-400">{classes[c.class_type]?.name || c.class_type}</span>
          </div>
        ))}
        {data.length === 0 && <p className="text-xs text-gray-500">暂无排行数据</p>}
      </div>
    </div>
  );
}

export default App;