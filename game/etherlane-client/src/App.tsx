import { useState, useEffect, useCallback, useRef } from 'react';
import { localApi } from './lib/localApi';
import { audioManager } from './AudioManager';
import CharacterSelect from './CharacterSelect';
import { 
  WorldMapVisualization, 
  AchievementPanel, 
  ArenaPanel, 
  PartyDungeonManager, 
  WorldBossPanel, 
  BuffDebuffPanel,
  DEFAULT_ACHIEVEMENTS,
  DEFAULT_WORLD_BOSSES,
  DEFAULT_BUFFS
} from './components';
import { Achievement, WorldBoss, Buff, Party, TalentNode } from './gameStore';

/* eslint-disable @typescript-eslint/no-explicit-any */

type GameView = 'login' | 'create_character' | 'game';
type GameTab = 'world' | 'combat' | 'equipment' | 'inventory' | 'quests' | 'pets' | 'skills' | 'social' | 'pvp' | 'dungeon' | 'shop' | 'leaderboard' | 'talent' | 'arena' | 'party' | 'worldboss' | 'achievement' | 'autobattle';

const QUALITY_COLORS: Record<string, string> = {
  common: '#FFFFFF', uncommon: '#1EFF00', rare: '#0070DD',
  epic: '#A335EE', legendary: '#FF8000', artifact: '#E6CC80'
};
const QUALITY_NAMES: Record<string, string> = {
  common: '普通', uncommon: '优秀', rare: '精良',
  epic: '史诗', legendary: '传说', artifact: '神器'
};

const DEFAULT_TALENT_NODES: TalentNode[] = [
  { id: 't1', name: 'Power Strike', nameCn: '强力打击', description: '增加攻击力', maxPoints: 5, currentPoints: 0, x: 0, y: 0, icon: '⚔️', statBonus: { attack: 5 } },
  { id: 't2', name: 'Iron Skin', nameCn: '铁壁', description: '增加防御力', maxPoints: 5, currentPoints: 0, x: 1, y: 0, icon: '🛡️', statBonus: { defense: 5 } },
  { id: 't3', name: 'Vitality', nameCn: '生命强化', description: '增加生命值', maxPoints: 5, currentPoints: 0, x: 2, y: 0, icon: '❤️', statBonus: { hp: 50 } },
  { id: 't4', name: 'Critical Eye', nameCn: '鹰眼', description: '增加暴击率', maxPoints: 3, currentPoints: 0, x: 0, y: 1, icon: '👁️', statBonus: { critRate: 0.02 }, requiredNodeId: 't1' },
  { id: 't5', name: 'Swift Feet', nameCn: '疾风步', description: '增加闪避率', maxPoints: 3, currentPoints: 0, x: 1, y: 1, icon: '💨', statBonus: { dodgeRate: 0.02 }, requiredNodeId: 't2' },
  { id: 't6', name: 'Mana Flow', nameCn: '法力涌动', description: '增加法力值', maxPoints: 5, currentPoints: 0, x: 2, y: 1, icon: '💧', statBonus: { mp: 30 }, requiredNodeId: 't3' },
  { id: 't7', name: 'Berserker', nameCn: '狂战士', description: '增加暴击伤害', maxPoints: 3, currentPoints: 0, x: 0, y: 2, icon: '🔥', statBonus: { critDamage: 0.1 }, requiredNodeId: 't4' },
  { id: 't8', name: 'Combo Master', nameCn: '连击大师', description: '增加连击伤害', maxPoints: 3, currentPoints: 0, x: 1, y: 2, icon: '⚡', statBonus: { comboDamage: 0.1 }, requiredNodeId: 't5' },
];

const api = localApi;

function App() {
  const [view, setView] = useState<GameView>('game');
  const [tab, setTab] = useState<GameTab>('world');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [_loading, setLoading] = useState(false);

  const [character, setCharacter] = useState<any>(null);
  const [races, setRaces] = useState<any>({});
  const [classes, setClasses] = useState<any>({});
  const [zones, setZones] = useState<any>({});
  const [_factions, setFactions] = useState<any>({});

  const [_charName, setCharName] = useState('');
  const [_selectedRace, setSelectedRace] = useState('human');
  const [_selectedClass, setSelectedClass] = useState('warrior');
  const [_selectedFaction, setSelectedFaction] = useState('human_faction');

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

  const [achievements] = useState<Achievement[]>(DEFAULT_ACHIEVEMENTS);
  const [worldBosses] = useState<WorldBoss[]>(DEFAULT_WORLD_BOSSES);
  const [buffs] = useState<Buff[]>(DEFAULT_BUFFS);
  const [party, setParty] = useState<Party | null>(null);
  const [talentNodes, setTalentNodes] = useState<TalentNode[]>(DEFAULT_TALENT_NODES);
  const [autoBattleActive, setAutoBattleActive] = useState(false);
  const [autoBattleConfig, setAutoBattleConfig] = useState<{
    useSkills: boolean;
    usePotions: boolean;
    autoLoot: boolean;
    healThreshold: number;
    targetPriority: 'nearest' | 'lowest_hp' | 'highest_level';
  }>({
    useSkills: true,
    usePotions: true,
    autoLoot: true,
    healThreshold: 0.3,
    targetPriority: 'nearest'
  });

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
    } catch { } finally {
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

  useEffect(() => {
    audioManager.init();
  }, []);

  useEffect(() => {
    (async () => {
      try {
        await loadGameData();
        const c = await api.getCharacter();
        setCharacter(c);
        setView('game');
      } catch (e: any) {
        console.log('获取角色失败，跳转到创建页面', e);
        setView('create_character');
      }
    })();
  }, []);

  useEffect(() => {
    if (view === 'game' && !character && !refreshingCharacterRef.current) {
      refreshCharacter();
    }
  }, [view, character, refreshCharacter]);

  const handleLogout = () => {
    setCharacter(null);
    setView('create_character');
  };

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
        case 'arena': setPvpRecords(await api.getPvpRecords()); break;
      }
    } catch (e: any) { showErr(e.message); }
  };

  const switchTab = (t: GameTab) => {
    audioManager.play('tab_switch');
    setTab(t);
    loadTabData(t);
  };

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
    
    let targetMonster;
    switch (autoBattleConfig.targetPriority) {
      case 'lowest_hp':
        targetMonster = monsters.reduce((a: any, b: any) => a.hp < b.hp ? a : b);
        break;
      case 'highest_level':
        targetMonster = monsters.reduce((a: any, b: any) => a.level > b.level ? a : b);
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
    { key: 'talent', label: '天赋' },
    { key: 'pets', label: '宠物' },
    { key: 'dungeon', label: '副本' },
    { key: 'party', label: '组队' },
    { key: 'pvp', label: '竞技' },
    { key: 'arena', label: '竞技场' },
    { key: 'worldboss', label: '世界BOSS' },
    { key: 'shop', label: '商店' },
    { key: 'social', label: '社交' },
    { key: 'leaderboard', label: '排行' },
    { key: 'achievement', label: '成就' },
    { key: 'autobattle', label: '自动战斗' },
  ];

  return (
    <div className="h-screen flex flex-col" style={{ background: currentZone.bg_color || '#0a0a1a' }}>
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
          <button className="game-btn game-btn-danger text-xs py-1 px-2" onClick={handleLogout}>重选角色</button>
        </div>
      </div>

      <BuffDebuffPanel buffs={buffs} />

      {error && <div className="mx-1 bg-red-900/50 border border-red-500/50 rounded p-2 text-sm text-red-300">{error}</div>}
      {message && <div className="mx-1 bg-green-900/50 border border-green-500/50 rounded p-2 text-sm text-green-300">{message}</div>}

      <div className="flex gap-1 mx-1 mt-1 flex-shrink-0 overflow-x-auto">
        {tabs.map(t => (
          <button key={t.key} className={`game-btn text-xs py-1 px-3 whitespace-nowrap ${tab === t.key ? 'game-btn-primary' : ''}`}
            onClick={() => switchTab(t.key)}>
            {t.label}
          </button>
        ))}
      </div>

      <div className="flex-1 m-1 game-panel p-3 overflow-y-auto">
        {tab === 'world' && <WorldPanel character={character} zones={zones} currentZone={currentZone}
          onMove={async (zone: string) => { try { await api.moveCharacter(zone); await refreshCharacter(); showMsg(`已前往${zones[zone]?.name}`); } catch (e: any) { showErr(e.message); } }} />}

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
              await api.abandonQuest(id); 
              showMsg('任务已放弃'); 
              setQuests(await api.getQuests()); 
            } catch (e: any) { showErr(e.message); } 
          }} />}

        {tab === 'pets' && <PetPanel pets={pets} mounts={mounts}
          onCapture={async () => { 
            try { 
              audioManager.play('pet_capture');
              const r = await api.capturePet(); 
              showMsg(r.message); 
              setPets(await api.getPets()); 
            } catch (e: any) { showErr(e.message); } 
          }}
          onPetAction={async (id: number, action: string, _data?: string) => { 
            try { 
              if (action === 'activate') audioManager.play('pet_happy');
              else if (action === 'feed') audioManager.play('item_use');
              else if (action === 'release') audioManager.play('pet_sad');
              const r = await api.petAction(id, action); 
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

        {tab === 'talent' && <TalentTreePanel 
          nodes={talentNodes} 
          talentPoints={character.talent_points || 0}
          onAllocate={async (nodeId: string) => {
            try {
              const newNodes = talentNodes.map(n => {
                if (n.id === nodeId && n.currentPoints < n.maxPoints) {
                  const required = n.requiredNodeId ? talentNodes.find(rn => rn.id === n.requiredNodeId) : null;
                  if (required && required.currentPoints === 0) {
                    return n;
                  }
                  return { ...n, currentPoints: n.currentPoints + 1 };
                }
                return n;
              });
              setTalentNodes(newNodes);
              showMsg('天赋点已分配');
              await refreshCharacter();
            } catch (e: any) { showErr(e.message); }
          }}
        />}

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

        {tab === 'party' && <PartyDungeonManager 
          party={party}
          onJoinParty={(partyId: string) => {
            console.log('Join party:', partyId);
            showMsg('已加入队伍');
          }}
          onCreateParty={() => {
            const newParty: Party = {
              id: 'party_' + Date.now(),
              members: [{ id: 'p1', name: character.name, level: character.level, class: classInfo.name || '战士', hp: character.hp, maxHp: character.max_hp, isOnline: true, isLeader: true }],
              leaderId: 'p1',
              isInDungeon: false
            };
            setParty(newParty);
            showMsg('队伍已创建');
          }}
          onLeaveParty={() => {
            setParty(null);
            showMsg('已离开队伍');
          }}
          onInviteMember={(playerName: string) => {
            if (party) {
              const newMember = { id: 'p' + Date.now(), name: playerName, level: 1, class: '战士', hp: 100, maxHp: 100, isOnline: true, isLeader: false };
              setParty({ ...party, members: [...party.members, newMember] });
              showMsg(`已邀请 ${playerName}`);
            }
          }}
          onKickMember={(memberId: string) => {
            if (party) {
              setParty({ ...party, members: party.members.filter(m => m.id !== memberId) });
              showMsg('已踢出成员');
            }
          }}
          onStartDungeon={(_dungeonId: string) => {
            showMsg('开始副本挑战！');
            setTab('dungeon');
          }}
          availableDungeons={dungeons}
        />}

        {tab === 'pvp' && <PvpPanel pvpRecords={pvpRecords} character={character}
          onMatch={async (mode: string) => {
            try {
              const r = await api.pvpBattle(mode);
              setBattleLog(r.battle_log || []);
              setTab('combat');
              await refreshCharacter();
              setPvpRecords(await api.getPvpRecords());
              if (r.result === 'victory') showMsg('PVP胜利！');
              else showMsg('PVP失败...');
            } catch (e: any) { showErr(e.message); }
          }} />}

        {tab === 'arena' && <ArenaPanel 
          currentRating={character.pvp_rating || 1000}
          matchHistory={pvpRecords.slice(0, 10)}
          onMatch={async (type: string) => {
            try {
              const r = await api.pvpBattle(type);
              setBattleLog(r.battle_log || []);
              setTab('combat');
              await refreshCharacter();
              setPvpRecords(await api.getPvpRecords());
              if (r.result === 'victory') showMsg('竞技场胜利！');
              else showMsg('竞技场失败...');
            } catch (e: any) { showErr(e.message); }
          }}
        />}

        {tab === 'worldboss' && <WorldBossPanel 
          worldBosses={worldBosses}
          onJoinBattle={async (bossId: string) => {
            try {
              audioManager.play('boss_battle');
              const boss = worldBosses.find(b => b.id === bossId);
              if (boss && boss.isAlive) {
                showMsg(`正在挑战 ${boss.nameCn}...`);
                setTab('combat');
              }
            } catch (e: any) { showErr(e.message); }
          }}
        />}

        {tab === 'shop' && <ShopPanel items={shopItems}
          onBuy={async (name: string, qty: number) => {
            try {
              audioManager.play('item_pickup');
              const r = await api.buyItem(name, qty);
              showMsg(r.message);
              setShopItems(await api.getShop());
              setInventory(await api.getInventory());
              await refreshCharacter();
            } catch (e: any) { showErr(e.message); }
          }} />}

        {tab === 'social' && <SocialPanel friends={friends} guild={guild} chatMessages={chatMessages} chatInput={chatInput} chatChannel={chatChannel}
          onChatInputChange={setChatInput}
          onChannelChange={(ch: string) => { setChatChannel(ch); api.getChat(ch).then(setChatMessages); }}
          onSendChat={async () => {
            if (!chatInput.trim()) return;
            try {
              await api.sendChat(chatChannel, chatInput);
              setChatInput('');
              setChatMessages(await api.getChat(chatChannel));
            } catch (e: any) { showErr(e.message); }
          }}
          onAddFriend={async (name: string) => { try { await api.friendAction('add', name); setFriends(await api.getFriends()); showMsg('已发送好友请求'); } catch (e: any) { showErr(e.message); } }}
          onRemoveFriend={async (id: number) => { try { await api.friendAction('remove', String(id)); setFriends(await api.getFriends()); showMsg('已删除好友'); } catch (e: any) { showErr(e.message); } }}
        />}

        {tab === 'leaderboard' && <LeaderboardPanel data={leaderboard} classes={classes} />}

        {tab === 'achievement' && <AchievementPanel achievements={achievements} />}

        {tab === 'autobattle' && <AutoBattlePanelContent 
          isActive={autoBattleActive}
          config={autoBattleConfig}
          character={character}
          currentZone={currentZone}
          battleLog={battleLog}
          onToggle={() => setAutoBattleActive(!autoBattleActive)}
          onUpdateConfig={(newConfig: any) => setAutoBattleConfig({ ...autoBattleConfig, ...newConfig })}
          onBattle={handleAutoBattle}
        />}
      </div>
    </div>
  );
}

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
              <span className="text-red-400 mr-2">攻+{p.attack_bonus || 0}</span>
              <span className="text-green-400 mr-2">防+{p.defense_bonus || 0}</span>
            </div>
            <div className="flex gap-1 mt-1">
              {!p.is_active && <button className="game-btn game-btn-primary text-xs py-0 px-1" onClick={() => onPetAction(p.id, 'activate')}>出战</button>}
              <button className="game-btn text-xs py-0 px-1" onClick={() => onPetAction(p.id, 'feed')}>喂养</button>
              <button className="game-btn game-btn-danger text-xs py-0 px-1" onClick={() => onPetAction(p.id, 'release')}>放生</button>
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
  const classInfo = classes[character.class_type] || {};
  const talentBranches = classInfo.talent_branches || [];
  const talentBuild = (() => { try { return JSON.parse(character.talent_build || '{}'); } catch { return {}; } })();

  return (
    <div>
      <h3 className="text-sm font-bold mb-2 text-gray-300">技能列表 ({classInfo.name})</h3>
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
        {skills.length === 0 && <p className="text-xs text-gray-500 col-span-3">暂无技能</p>}
      </div>

      {talentBranches.length > 0 && (
        <>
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
        </>
      )}
    </div>
  );
}

function TalentTreePanel({ nodes, talentPoints, onAllocate }: any) {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold text-gray-300">天赋树</h3>
        <span className="text-yellow-400 text-sm">剩余天赋点: {talentPoints}</span>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {nodes.map((node: TalentNode) => {
          const canAllocate = talentPoints > 0 && node.currentPoints < node.maxPoints;
          const required = node.requiredNodeId ? nodes.find((n: TalentNode) => n.id === node.requiredNodeId) : null;
          const isLocked = required && required.currentPoints === 0;
          
          return (
            <div key={node.id} className={`p-3 rounded border ${isLocked ? 'bg-gray-900/50 border-gray-800 opacity-50' : node.currentPoints > 0 ? 'bg-purple-900/30 border-purple-500' : 'bg-gray-800/50 border-gray-700'}`}>
              <div className="text-2xl mb-2">{node.icon}</div>
              <div className="font-bold text-sm text-purple-300">{node.nameCn}</div>
              <div className="text-xs text-gray-400 mt-1">{node.description}</div>
              <div className="text-xs text-yellow-400 mt-1">{node.currentPoints}/{node.maxPoints}</div>
              {Object.entries(node.statBonus).map(([stat, value]: any) => (
                value > 0 && <div key={stat} className="text-xs text-green-400">+{value} {stat}</div>
              ))}
              <button 
                className="game-btn game-btn-primary text-xs mt-2 w-full" 
                onClick={() => onAllocate(node.id)}
                disabled={!canAllocate || isLocked}
              >
                {isLocked ? '需要前置' : '分配'}
              </button>
            </div>
          );
        })}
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
        {dungeons.length === 0 && <p className="text-xs text-gray-500 col-span-2">暂无可用副本</p>}
      </div>
    </div>
  );
}

function PvpPanel({ pvpRecords, character, onMatch }: any) {
  const latestRating = pvpRecords.length > 0 ? pvpRecords[0].arena_rating : character?.pvp_rating || 1000;
  return (
    <div>
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-sm font-bold text-gray-300">PVP竞技 (当前积分: <span className="text-yellow-400">{latestRating}</span>)</h3>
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
        {items.length === 0 && <p className="text-xs text-gray-500 col-span-3">商店暂无商品</p>}
      </div>
    </div>
  );
}

function SocialPanel({ friends, guild, chatMessages, chatInput, chatChannel, onChatInputChange, onChannelChange, onSendChat, onAddFriend, onRemoveFriend }: any) {
  const [friendName, setFriendName] = useState('');
  const channels = ['world', 'faction', 'zone', 'guild', 'trade'];

  return (
    <div className="flex gap-3 h-full">
      <div className="w-1/3">
        <h3 className="text-sm font-bold mb-2 text-gray-300">好友列表 ({friends.length})</h3>
        <div className="space-y-1 mb-4 max-h-32 overflow-y-auto">
          {friends.map((f: any) => (
            <div key={f.id} className="p-1 rounded bg-gray-800/50 text-xs flex items-center justify-between">
              <div>
                <span className="font-bold">{f.name}</span>
                <span className="text-gray-400 ml-1">Lv.{f.level}</span>
              </div>
              <button className="text-red-400 text-xs" onClick={() => onRemoveFriend(f.id)}>删除</button>
            </div>
          ))}
          {friends.length === 0 && <p className="text-xs text-gray-500">暂无好友</p>}
        </div>
        <div className="flex gap-1 mb-4">
          <input className="flex-1 p-1 rounded bg-gray-800 border border-gray-600 text-white text-xs" placeholder="玩家名" value={friendName} onChange={e => setFriendName(e.target.value)} />
          <button className="game-btn game-btn-primary text-xs" onClick={() => { if (friendName) { onAddFriend(friendName); setFriendName(''); } }}>添加</button>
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
          <p className="text-xs text-gray-500">暂无公会</p>
        )}
      </div>

      <div className="flex-1 flex flex-col">
        <div className="flex gap-1 mb-2">
          {channels.map(ch => (
            <button key={ch} className={`game-btn text-xs py-0 px-2 ${chatChannel === ch ? 'game-btn-primary' : ''}`}
              onClick={() => onChannelChange(ch)}>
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
            placeholder="输入消息..." value={chatInput} onChange={e => onChatInputChange(e.target.value)}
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

function AutoBattlePanelContent({ isActive, config, character, currentZone, battleLog, onToggle, onUpdateConfig, onBattle }: any) {
  const monsters = currentZone.monsters || [];
  
  return (
    <div className="flex gap-3 h-full">
      <div className="w-1/3">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold text-gray-300">自动战斗设置</h3>
          <button 
            className={`game-btn ${isActive ? 'game-btn-danger' : 'game-btn-success'} text-xs`}
            onClick={onToggle}
          >
            {isActive ? '停止' : '开始'}
          </button>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <input type="checkbox" id="autoSkills" checked={config.useSkills} onChange={(e) => onUpdateConfig({ useSkills: e.target.checked })} />
            <label htmlFor="autoSkills" className="text-xs text-gray-300">自动使用技能</label>
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" id="autoPotions" checked={config.usePotions} onChange={(e) => onUpdateConfig({ usePotions: e.target.checked })} />
            <label htmlFor="autoPotions" className="text-xs text-gray-300">自动使用药水</label>
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" id="autoLoot" checked={config.autoLoot} onChange={(e) => onUpdateConfig({ autoLoot: e.target.checked })} />
            <label htmlFor="autoLoot" className="text-xs text-gray-300">自动拾取</label>
          </div>
          <div>
            <label className="text-xs text-gray-400 block mb-1">治疗阈值: {Math.round(config.healThreshold * 100)}%</label>
            <input type="range" min="0.1" max="0.9" step="0.1" value={config.healThreshold} onChange={(e) => onUpdateConfig({ healThreshold: parseFloat(e.target.value) })} className="w-full" />
          </div>
          <div>
            <label className="text-xs text-gray-400 block mb-1">目标优先级</label>
            <select value={config.targetPriority} onChange={(e) => onUpdateConfig({ targetPriority: e.target.value })} className="w-full bg-gray-700 text-white rounded px-2 py-1 text-xs">
              <option value="nearest">最近目标</option>
              <option value="lowest_hp">血量最低</option>
              <option value="highest_level">等级最高</option>
            </select>
          </div>
        </div>

        {isActive && (
          <div className="mt-4 p-2 rounded bg-green-900/30 border border-green-500/30">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-xs text-green-400">自动战斗进行中...</span>
            </div>
            <div className="text-xs text-gray-400 mt-1">当前区域: {currentZone.name || '未知'}</div>
            <div className="text-xs text-gray-400">可用怪物: {monsters.length}只</div>
          </div>
        )}

        {!isActive && monsters.length === 0 && (
          <div className="mt-4 p-2 rounded bg-yellow-900/30 border border-yellow-500/30">
            <span className="text-xs text-yellow-400">当前区域没有怪物，请移动到其他区域</span>
          </div>
        )}
      </div>
      
      <div className="flex-1 flex flex-col">
        <h3 className="text-sm font-bold mb-2 text-gray-300">战斗记录</h3>
        <div className="flex-1 bg-gray-900/50 rounded p-2 overflow-y-auto text-xs space-y-1">
          {battleLog.length === 0 ? (
            <p className="text-gray-500">等待自动战斗开始...</p>
          ) : (
            battleLog.map((log: string, i: number) => (
              <div key={i} className={log.includes('胜利') ? 'text-green-400' : log.includes('失败') ? 'text-red-400' : log.includes('暴击') ? 'text-yellow-400' : 'text-gray-300'}>
                {log}
              </div>
            ))
          )}
        </div>
        <button className="game-btn game-btn-primary text-xs mt-2" onClick={onBattle} disabled={character.hp <= 0 || monsters.length === 0}>
          手动战斗一次
        </button>
      </div>
    </div>
  );
}

export default App;
