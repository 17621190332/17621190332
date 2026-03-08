// GameHUD - Main game UI overlay with all HUD elements
import { useState, useEffect, useRef } from 'react';
import { GameState, Enemy, Skill, GameSettings, Message } from './gameStore';

interface Props {
  state: GameState;
  targetEnemy: Enemy | null;
  onUseSkill: (index: number) => void;
  onUseItem: (itemId: string) => void;
  _onSelectTarget?: (id: string) => void;
  onDialogueOption: (action: string) => void;
  onSendChat: (msg: string) => void;
  onToggleInventory: () => void;
  onToggleQuests: () => void;
  onToggleMap: () => void;
  onToggleSettings: () => void;
  onToggleSocial: () => void;
  onUpdateSettings: (settings: Partial<GameSettings>) => void;
  onSetRespawn: () => void;
  onFollow: (playerId: string, playerName: string) => void;
  onUnfollow: (playerId: string, playerName: string) => void;
  onSendMessage: (recipientId: string, recipientName: string, content: string) => void;
  onReadMessage: (messageId: string) => void;
  onSendFriendRequest?: (playerId: string, playerName: string) => void;
  onAcceptFriendRequest?: (playerId: string, playerName: string) => void;
  onCreateGroup?: (groupName: string, memberIds: string[]) => void;
}

// Helper: get rarity color
function rarityColor(rarity: string): string {
  switch (rarity) {
    case 'common': return '#9ca3af';
    case 'uncommon': return '#22c55e';
    case 'rare': return '#3b82f6';
    case 'epic': return '#a855f7';
    case 'legendary': return '#f59e0b';
    default: return '#9ca3af';
  }
}

function rarityName(rarity: string): string {
  switch (rarity) {
    case 'common': return '普通';
    case 'uncommon': return '优秀';
    case 'rare': return '稀有';
    case 'epic': return '史诗';
    case 'legendary': return '传说';
    default: return '普通';
  }
}

function className(c: string): string {
  const map: Record<string, string> = {
    warrior: '战士', mage: '法师', ranger: '游侠',
    priest: '牧师', assassin: '刺客', warlock: '术士',
  };
  return map[c] || c;
}

function factionName(f: string): string {
  const map: Record<string, string> = {
    holy_alliance: '圣光联盟', shadow_cult: '暗影教派',
    iron_forge: '铁炉同盟', star_tribe: '星陨部落', neutral: '中立',
  };
  return map[f] || f;
}

export default function GameHUD({
  state, targetEnemy, onUseSkill, onUseItem,
  onDialogueOption, onSendChat, onToggleInventory, onToggleQuests, onToggleMap,
  onToggleSettings, onToggleSocial, onUpdateSettings, onSetRespawn,
  onFollow, onUnfollow, onSendMessage, onReadMessage, onSendFriendRequest: _onSendFriendRequest, onAcceptFriendRequest: _onAcceptFriendRequest, onCreateGroup: _onCreateGroup
}: Props) {
  const [chatInput, setChatInput] = useState('');
  const [chatExpanded, setChatExpanded] = useState(false);
  const [messageInput, setMessageInput] = useState('');
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const chatRef = useRef<HTMLDivElement>(null);
  const { player } = state;

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [state.chatMessages.length]);

  const hpPercent = (player.hp / player.maxHp) * 100;
  const mpPercent = (player.mp / player.maxMp) * 100;
  const expPercent = (player.exp / player.expToNext) * 100;

  // Get conversations
  const conversations = state.messages.reduce((acc, msg) => {
    const key = msg.senderId === player.id ? msg.recipientId : msg.senderId;
    if (!acc[key]) {
      acc[key] = {
        id: key,
        name: msg.senderId === player.id ? msg.recipientName : msg.senderName,
        messages: [],
        lastMessage: msg,
        unread: false
      };
    }
    acc[key].messages.push(msg);
    acc[key].lastMessage = msg;
    if (msg.recipientId === player.id && !msg.read) {
      acc[key].unread = true;
    }
    return acc;
  }, {} as Record<string, {
    id: string;
    name: string;
    messages: Message[];
    lastMessage: Message;
    unread: boolean;
  }>);

  const conversationList = Object.values(conversations).sort((a, b) => 
    b.lastMessage.timestamp - a.lastMessage.timestamp
  );

  // Get online players
  const onlinePlayers = state.onlinePlayers.filter(id => id !== player.id).map(id => ({
    id,
    name: `玩家${id.split('-')[1]}`,
    isFollowing: player.social.following.includes(id)
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-10" style={{ fontFamily: '"Microsoft YaHei", "SimHei", Arial, sans-serif' }}>
      {/* Top Left - Player info frame */}
      <div className="absolute top-3 left-3 pointer-events-auto">
        <div className="rounded-xl p-3 min-w-64" style={{
          background: 'linear-gradient(135deg, rgba(10,10,40,0.9) 0%, rgba(20,20,50,0.85) 100%)',
          border: '1px solid rgba(68,136,255,0.3)',
          boxShadow: '0 0 20px rgba(0,0,0,0.5), inset 0 0 20px rgba(68,136,255,0.05)',
        }}>
          {/* Player name & level */}
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg font-bold" style={{
                background: 'linear-gradient(135deg, #1a3a6a, #2a4a8a)',
                border: '1px solid rgba(68,136,255,0.5)',
              }}>
                {player.level}
              </div>
              <div>
                <div className="text-white font-bold text-sm">{player.name}</div>
                <div className="text-blue-300 text-xs">{className(player.charClass)} · {factionName(player.faction)}</div>
              </div>
            </div>
          </div>
          {/* HP bar */}
          <div className="mb-1.5">
            <div className="flex justify-between text-xs mb-0.5">
              <span className="text-red-300">HP</span>
              <span className="text-red-200">{Math.floor(player.hp)}/{player.maxHp}</span>
            </div>
            <div className="h-4 rounded-full overflow-hidden" style={{ background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(200,50,50,0.3)' }}>
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${hpPercent}%`,
                  background: hpPercent > 50
                    ? 'linear-gradient(90deg, #22aa22, #44cc44)'
                    : hpPercent > 25
                    ? 'linear-gradient(90deg, #ccaa22, #eedd44)'
                    : 'linear-gradient(90deg, #cc2222, #ff4444)',
                  boxShadow: '0 0 8px rgba(255,100,100,0.3)',
                }}
              />
            </div>
          </div>
          {/* MP bar */}
          <div className="mb-1.5">
            <div className="flex justify-between text-xs mb-0.5">
              <span className="text-blue-300">MP</span>
              <span className="text-blue-200">{Math.floor(player.mp)}/{player.maxMp}</span>
            </div>
            <div className="h-3 rounded-full overflow-hidden" style={{ background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(50,100,200,0.3)' }}>
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${mpPercent}%`,
                  background: 'linear-gradient(90deg, #2244cc, #4488ff)',
                  boxShadow: '0 0 8px rgba(68,136,255,0.3)',
                }}
              />
            </div>
          </div>
          {/* EXP bar */}
          <div>
            <div className="flex justify-between text-xs mb-0.5">
              <span className="text-yellow-300">EXP</span>
              <span className="text-yellow-200">{player.exp}/{player.expToNext}</span>
            </div>
            <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(200,200,50,0.2)' }}>
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${expPercent}%`,
                  background: 'linear-gradient(90deg, #aa8800, #ffcc44)',
                }}
              />
            </div>
          </div>
          {/* Stats line */}
          <div className="flex gap-3 mt-2 text-xs text-gray-400">
            <span>ATK:{player.attack}</span>
            <span>DEF:{player.defense}</span>
            <span>SPD:{player.speed}</span>
            <span>金币:{player.gold}</span>
          </div>
        </div>
      </div>

      {/* Top Right - Target frame */}
      {targetEnemy && targetEnemy.isAlive && (
        <div className="absolute top-3 right-3 pointer-events-auto">
          <div className="rounded-xl p-3 min-w-56" style={{
            background: 'linear-gradient(135deg, rgba(40,10,10,0.9) 0%, rgba(50,20,20,0.85) 100%)',
            border: `1px solid ${targetEnemy.type === 'boss' ? 'rgba(255,68,0,0.5)' : targetEnemy.type === 'elite' ? 'rgba(255,170,0,0.5)' : 'rgba(200,50,50,0.3)'}`,
            boxShadow: '0 0 20px rgba(0,0,0,0.5)',
          }}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="text-red-400 text-xs">
                  {targetEnemy.type === 'boss' ? '首领' : targetEnemy.type === 'elite' ? '精英' : '普通'}
                </div>
                <div className="text-white font-bold text-sm">{targetEnemy.nameCn}</div>
              </div>
              <div className="text-yellow-300 text-sm font-bold">Lv.{targetEnemy.level}</div>
            </div>
            <div className="h-4 rounded-full overflow-hidden" style={{ background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(200,50,50,0.3)' }}>
              <div
                className="h-full rounded-full transition-all duration-200"
                style={{
                  width: `${(targetEnemy.hp / targetEnemy.maxHp) * 100}%`,
                  background: targetEnemy.type === 'boss'
                    ? 'linear-gradient(90deg, #cc4400, #ff6622)'
                    : 'linear-gradient(90deg, #cc2222, #ff4444)',
                  boxShadow: '0 0 8px rgba(255,50,50,0.3)',
                }}
              />
            </div>
            <div className="text-right text-xs text-red-300 mt-1">
              {targetEnemy.hp}/{targetEnemy.maxHp}
            </div>
          </div>
        </div>
      )}

      {/* Top Center - Zone name */}
      <div className="absolute top-3 left-1/2 -translate-x-1/2 text-center">
        <div className="text-white text-sm font-bold tracking-wider" style={{
          textShadow: '0 0 10px rgba(68,136,255,0.5), 0 2px 4px rgba(0,0,0,0.8)',
        }}>
          {state.currentZoneCn}
        </div>
        <div className="text-blue-300 text-xs tracking-widest" style={{
          textShadow: '0 0 8px rgba(68,136,255,0.3)',
        }}>
          {state.currentZone}
        </div>
      </div>

      {/* Bottom Center - Skill bar */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-auto">
        <div className="flex items-end gap-1.5 p-2 rounded-xl" style={{
          background: 'linear-gradient(180deg, rgba(10,10,30,0.85) 0%, rgba(15,15,40,0.9) 100%)',
          border: '1px solid rgba(68,136,255,0.2)',
          boxShadow: '0 -4px 20px rgba(0,0,0,0.5)',
        }}>
          {player.skills.map((skill, i) => (
            <SkillButton key={skill.id} skill={skill} index={i} onUse={onUseSkill} playerMp={player.mp} />
          ))}
          {/* Separator */}
          <div className="w-px h-12 bg-gray-600 mx-1" />
          {/* Quick items */}
          {player.inventory.filter(item => item.type === 'consumable').slice(0, 2).map(item => (
            <button
              key={item.id}
              onClick={() => onUseItem(item.id)}
              className="relative w-11 h-11 rounded-lg flex items-center justify-center text-lg transition-all hover:scale-110 hover:brightness-125"
              style={{
                background: 'linear-gradient(135deg, rgba(30,30,60,0.8), rgba(40,40,80,0.8))',
                border: `1px solid ${rarityColor(item.rarity)}44`,
              }}
              title={`${item.nameCn} (${item.quantity})`}
            >
              {item.icon}
              <span className="absolute -bottom-0.5 -right-0.5 text-xs bg-black/70 rounded px-1 text-gray-300">
                {item.quantity}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Right - Menu buttons */}
      <div className="absolute bottom-4 right-3 pointer-events-auto flex flex-col gap-1.5">
        {
          [
            { label: '背包', key: 'I', action: onToggleInventory, icon: '🎒' },
            { label: '任务', key: 'L', action: onToggleQuests, icon: '📜' },
            { label: '地图', key: 'M', action: onToggleMap, icon: '🗺️' },
            { label: '社交', key: 'O', action: onToggleSocial, icon: '👥' },
            { label: '设置', key: 'Esc', action: onToggleSettings, icon: '⚙️' },
            { label: '复活点', key: '', action: onSetRespawn, icon: '🚩' },
          ].map(btn => (
            <button
              key={btn.label}
              onClick={btn.action}
              className="w-12 h-12 rounded-lg flex flex-col items-center justify-center text-xs text-gray-300 hover:text-white transition-all hover:scale-110"
              style={{
                background: 'linear-gradient(135deg, rgba(10,10,30,0.85), rgba(20,20,50,0.85))',
                border: '1px solid rgba(68,136,255,0.2)',
              }}
            >
              <span className="text-lg">{btn.icon}</span>
              <span className="text-xs text-gray-500">{btn.key}</span>
            </button>
          ))
        }
      </div>

      {/* Bottom Left - Chat panel */}
      <div className="absolute bottom-4 left-3 pointer-events-auto" style={{ width: chatExpanded ? 350 : 280 }}>
        <div className="rounded-xl overflow-hidden" style={{
          background: 'rgba(5,5,20,0.85)',
          border: '1px solid rgba(68,136,255,0.15)',
        }}>
          <div className="flex items-center justify-between px-3 py-1.5" style={{
            background: 'rgba(20,20,50,0.9)',
            borderBottom: '1px solid rgba(68,136,255,0.1)',
          }}>
            <span className="text-blue-300 text-xs font-bold">聊天</span>
            <button onClick={() => setChatExpanded(!chatExpanded)} className="text-gray-400 text-xs hover:text-white">
              {chatExpanded ? '收起' : '展开'}
            </button>
          </div>
          <div ref={chatRef} className="px-3 py-2 overflow-y-auto text-xs space-y-1" style={{ maxHeight: chatExpanded ? 200 : 100 }}>
            {state.chatMessages.slice(-20).map(msg => (
              <div key={msg.id}>
                <span className={`font-bold ${
                  msg.channel === 'system' ? 'text-yellow-400' :
                  msg.channel === 'world' ? 'text-green-400' :
                  msg.channel === 'party' ? 'text-blue-400' : 'text-purple-400'
                }`}>[{msg.sender}]</span>
                <span className="text-gray-300 ml-1">{msg.content}</span>
              </div>
            ))}
          </div>
          <div className="px-2 py-1.5 flex gap-1" style={{ borderTop: '1px solid rgba(68,136,255,0.1)' }}>
            <input
              type="text"
              value={chatInput}
              onChange={e => setChatInput(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter' && chatInput.trim()) {
                  onSendChat(chatInput.trim());
                  setChatInput('');
                }
              }}
              placeholder="输入消息..."
              className="flex-1 bg-gray-800/50 text-white text-xs px-2 py-1 rounded border border-gray-700/50 focus:outline-none focus:border-blue-500/50"
            />
            <button
              onClick={() => { if (chatInput.trim()) { onSendChat(chatInput.trim()); setChatInput(''); } }}
              className="px-2 py-1 bg-blue-600/50 text-white text-xs rounded hover:bg-blue-500/50"
            >
              发送
            </button>
          </div>
        </div>
      </div>

      {/* Minimap - Top right area, below target */}
      <div className="absolute top-20 right-3">
        <Minimap state={state} />
      </div>

      {/* Damage numbers */}
      {state.damageNumbers.map(dn => (
        <DamageNumberDisplay key={dn.id} dn={dn} />
      ))}

      {/* Notifications */}
      <div className="absolute top-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5">
        {state.notifications.map(n => (
          <div
            key={n.id}
            className="px-4 py-1.5 rounded-lg text-sm font-bold animate-bounce-in"
            style={{
              background: n.type === 'success' ? 'rgba(34,197,94,0.2)' :
                n.type === 'warning' ? 'rgba(234,179,8,0.2)' :
                n.type === 'error' ? 'rgba(239,68,68,0.2)' : 'rgba(59,130,246,0.2)',
              border: `1px solid ${
                n.type === 'success' ? 'rgba(34,197,94,0.4)' :
                n.type === 'warning' ? 'rgba(234,179,8,0.4)' :
                n.type === 'error' ? 'rgba(239,68,68,0.4)' : 'rgba(59,130,246,0.4)'
              }`,
              color: n.type === 'success' ? '#4ade80' :
                n.type === 'warning' ? '#fbbf24' :
                n.type === 'error' ? '#f87171' : '#60a5fa',
              textShadow: '0 0 10px currentColor',
            }}
          >
            {n.text}
          </div>
        ))}
      </div>

      {/* Combat indicator */}
      {state.isInCombat && (
        <div className="absolute top-3 left-1/2 translate-x-20 flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          <span className="text-red-400 text-xs font-bold">战斗中</span>
        </div>
      )}

      {/* Settings panel */}
      {state.showSettings && (
        <SettingsPanel settings={state.settings} onUpdate={onUpdateSettings} onClose={onToggleSettings} />
      )}

      {/* Star Power indicator (top-right, below minimap) */}
      <StarPowerIndicator starPower={state.starPower} />

      {/* Inventory panel */}
      {state.showInventory && (
        <InventoryPanel state={state} onUseItem={onUseItem} onClose={onToggleInventory} />
      )}

      {/* Quest panel */}
      {state.showQuests && (
        <QuestPanel state={state} onClose={onToggleQuests} />
      )}

      {/* Map panel */}
      {state.showMap && (
        <MapPanel state={state} onClose={onToggleMap} />
      )}

      {/* Dialogue */}
      {state.showDialogue && state.currentDialogue && (
        <DialoguePanel dialogue={state.currentDialogue} onOption={onDialogueOption} />
      )}

      {/* Social panel */}
      {state.showSocial && (
        <SocialPanel 
          state={state}
          conversations={conversationList}
          onlinePlayers={onlinePlayers}
          selectedConversation={selectedConversation}
          setSelectedConversation={setSelectedConversation}
          messageInput={messageInput}
          setMessageInput={setMessageInput}
          onClose={onToggleSocial}
          onFollow={onFollow}
          onUnfollow={onUnfollow}
          onSendMessage={onSendMessage}
          onReadMessage={onReadMessage}
        />
      )}

      {/* Mobile touch controls hint */}
      <div className="absolute bottom-20 left-3 md:hidden">
        <div className="text-gray-500 text-xs" style={{ textShadow: '0 0 4px rgba(0,0,0,0.8)' }}>
          左侧滑动移动 · 右侧滑动视角
        </div>
      </div>

      <style>{`
        @keyframes bounce-in {
          0% { transform: translateY(-10px); opacity: 0; }
          50% { transform: translateY(2px); }
          100% { transform: translateY(0); opacity: 1; }
        }
        .animate-bounce-in { animation: bounce-in 0.3s ease-out; }
      `}</style>
    </div>
  );
}

// Skill button component
function SkillButton({ skill, index, onUse, playerMp }: { skill: Skill; index: number; onUse: (i: number) => void; playerMp: number }) {
  const onCooldown = skill.currentCooldown > 0;
  const noMana = playerMp < skill.manaCost;
  const disabled = onCooldown || noMana;
  const elementColors: Record<string, string> = {
    light: '#ffdd44', shadow: '#8844cc', fire: '#ff4400',
    water: '#4488ff', wind: '#44ff88', earth: '#886644', physical: '#aaaaaa',
  };
  return (
    <button
      onClick={() => onUse(index)}
      disabled={disabled}
      className={`relative w-12 h-12 rounded-lg flex items-center justify-center text-xl transition-all ${
        disabled ? 'opacity-50 grayscale' : 'hover:scale-110 hover:brightness-125 active:scale-95'
      }`}
      style={{
        background: onCooldown
          ? 'rgba(30,30,30,0.9)'
          : `linear-gradient(135deg, rgba(30,30,60,0.9), ${elementColors[skill.element]}22)`,
        border: `1px solid ${elementColors[skill.element]}55`,
        boxShadow: onCooldown ? 'none' : `0 0 8px ${elementColors[skill.element]}22`,
      }}
      title={`${skill.nameCn} - ${skill.description}\n冷却: ${skill.cooldown}s | 消耗: ${skill.manaCost}MP`}
    >
      <span>{skill.icon}</span>
      
      {/* Cooldown overlay */}
      {onCooldown && (
        <div className="absolute inset-0 rounded-lg flex items-center justify-center bg-black/60">
          <span className="text-white text-xs font-bold">{Math.ceil(skill.currentCooldown)}s</span>
        </div>
      )}
      {/* Keybind */}
      <span className="absolute -top-1 -right-1 w-4 h-4 rounded text-xs flex items-center justify-center bg-gray-800 text-gray-400 border border-gray-600" style={{ fontSize: 9 }}>
        {skill.key}
      </span>
      {/* Mana cost indicator */}
      <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 text-blue-300 bg-black/80 rounded px-1" style={{ fontSize: 8 }}>
        {skill.manaCost}
      </span>
    </button>
  );
}

// Damage number floating display
function DamageNumberDisplay({ dn }: { dn: { id: string; value: number; type: string; timestamp: number } }) {
  const age = (Date.now() - dn.timestamp) / 1000;
  const opacity = Math.max(0, 1 - age);
  const yOffset = age * 60;
  const colors: Record<string, string> = {
    damage: '#ff4444',
    critical: '#ff8800',
    heal: '#44ff44',
    miss: '#888888',
  };
  return (
    <div
      className="absolute pointer-events-none font-bold text-center"
      style={{
        left: '50%',
        top: `${30 - yOffset}%`,
        transform: 'translateX(-50%)',
        color: colors[dn.type] || '#ffffff',
        fontSize: dn.type === 'critical' ? 28 : 20,
        opacity,
        textShadow: `0 0 10px ${colors[dn.type]}, 0 2px 4px rgba(0,0,0,0.8)`,
        transition: 'opacity 0.1s',
      }}
    >
      {dn.type === 'critical' && '暴击! '}
      {dn.type === 'heal' ? '+' : '-'}{dn.value}
    </div>
  );
}

// Minimap
function Minimap({ state }: { state: GameState }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const size = 120;
    const scale = 0.6;
    ctx.clearRect(0, 0, size, size);
    // Background
    ctx.fillStyle = 'rgba(5,10,25,0.9)';
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size / 2 - 2, 0, Math.PI * 2);
    ctx.fill();
    // Terrain color representation
    ctx.fillStyle = '#1a3322';
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size / 2 - 4, 0, Math.PI * 2);
    ctx.fill();
    const px = state.player.position.x;
    const pz = state.player.position.z;
    // Draw enemies
    state.enemies.forEach(e => {
      if (!e.isAlive) return;
      const ex = size / 2 + (e.position.x - px) * scale;
      const ez = size / 2 + (e.position.z - pz) * scale;
      if (ex > 5 && ex < size - 5 && ez > 5 && ez < size - 5) {
        ctx.fillStyle = e.type === 'boss' ? '#ff4400' : e.type === 'elite' ? '#ffaa00' : '#cc4444';
        ctx.beginPath();
        ctx.arc(ex, ez, e.type === 'boss' ? 4 : 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    });
    // Draw NPCs
    state.npcs.forEach(n => {
      const nx = size / 2 + (n.position.x - px) * scale;
      const nz = size / 2 + (n.position.z - pz) * scale;
      if (nx > 5 && nx < size - 5 && nz > 5 && nz < size - 5) {
        ctx.fillStyle = n.type === 'quest' ? '#ffdd00' : '#44cc44';
        ctx.beginPath();
        ctx.arc(nx, nz, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    });
    // Draw player (center)
    ctx.fillStyle = '#4488ff';
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#88bbff';
    ctx.lineWidth = 1;
    ctx.stroke();
    // Direction indicator
    const angle = state.player.rotation;
    ctx.strokeStyle = '#4488ff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(size / 2, size / 2);
    ctx.lineTo(
      size / 2 + Math.sin(angle) * 10,
      size / 2 - Math.cos(angle) * 10
    );
    ctx.stroke();
    // Border
    ctx.strokeStyle = 'rgba(68,136,255,0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size / 2 - 1, 0, Math.PI * 2);
    ctx.stroke();
  }, [state.player.position, state.enemies, state.npcs, state.player.rotation]);
  return (
    <div className="relative">
      <canvas
        ref={canvasRef}
        width={120}
        height={120}
        className="rounded-full"
        style={{ border: '2px solid rgba(68,136,255,0.3)' }}
      />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-xs text-gray-400 bg-black/70 px-1.5 rounded" style={{ fontSize: 9 }}>
        {Math.floor(state.player.position.x)}, {Math.floor(state.player.position.z)}
      </div>
    </div>
  );
}

// Inventory panel
function InventoryPanel({ state, onUseItem, onClose }: { state: GameState; onUseItem: (id: string) => void; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-20 flex items-center justify-center pointer-events-auto" onClick={onClose}>
      <div className="w-96 max-h-96 rounded-xl p-4 overflow-y-auto" onClick={e => e.stopPropagation()} style={{
        background: 'linear-gradient(180deg, rgba(10,10,35,0.95) 0%, rgba(15,15,45,0.95) 100%)',
        border: '1px solid rgba(68,136,255,0.3)',
        boxShadow: '0 0 40px rgba(0,0,0,0.8)',
      }}>
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-blue-200 font-bold text-lg">背包</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white text-xl">&times;</button>
        </div>
        <div className="grid grid-cols-5 gap-2">
          {state.player.inventory.map(item => (
            <button
              key={item.id}
              onClick={() => item.type === 'consumable' ? onUseItem(item.id) : undefined}
              className="w-14 h-14 rounded-lg flex flex-col items-center justify-center text-lg relative hover:scale-110 transition-transform group"
              style={{
                background: 'rgba(20,20,50,0.8)',
                border: `1px solid ${rarityColor(item.rarity)}66`,
              }}
              title={`${item.nameCn}\n${rarityName(item.rarity)}\n${item.description}`}
            >
              <span>{item.icon}</span>
              {item.quantity > 1 && (
                <span className="absolute bottom-0 right-0.5 text-xs text-gray-300 bg-black/70 rounded px-0.5">{item.quantity}</span>
              )}
              <div className="hidden group-hover:block absolute -top-12 left-1/2 -translate-x-1/2 bg-gray-900 border border-gray-600 rounded px-2 py-1 text-xs text-white whitespace-nowrap z-30">
                <span style={{ color: rarityColor(item.rarity) }}>{item.nameCn}</span>
              </div>
            </button>
          ))}
          {/* Empty slots */}
          {Array.from({ length: Math.max(0, 20 - state.player.inventory.length) }).map((_, i) => (
            <div key={`empty-${i}`} className="w-14 h-14 rounded-lg" style={{
              background: 'rgba(15,15,40,0.5)',
              border: '1px solid rgba(68,136,255,0.1)',
            }} />
          ))}
        </div>
      </div>
    </div>
  );
}

// Quest panel
function QuestPanel({ state, onClose }: { state: GameState; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-20 flex items-center justify-center pointer-events-auto" onClick={onClose}>
      <div className="w-96 max-h-96 rounded-xl p-4 overflow-y-auto" onClick={e => e.stopPropagation()} style={{
        background: 'linear-gradient(180deg, rgba(10,10,35,0.95) 0%, rgba(15,15,45,0.95) 100%)',
        border: '1px solid rgba(68,136,255,0.3)',
        boxShadow: '0 0 40px rgba(0,0,0,0.8)',
      }}>
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-blue-200 font-bold text-lg">任务日志</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white text-xl">&times;</button>
        </div>
        {state.player.quests.map(quest => (
          <div key={quest.id} className="mb-3 p-3 rounded-lg" style={{
            background: quest.active ? 'rgba(68,136,255,0.1)' : quest.completed ? 'rgba(34,197,94,0.1)' : 'rgba(30,30,60,0.5)',
            border: `1px solid ${quest.active ? 'rgba(68,136,255,0.3)' : quest.completed ? 'rgba(34,197,94,0.3)' : 'rgba(100,100,150,0.2)'}`,
          }}>
            <div className="flex items-center gap-2 mb-1">
              <span className={`text-xs px-1.5 py-0.5 rounded ${
                quest.type === 'main' ? 'bg-amber-500/20 text-amber-300' :
                quest.type === 'side' ? 'bg-blue-500/20 text-blue-300' :
                'bg-purple-500/20 text-purple-300'
              }`}>
                {quest.type === 'main' ? '主线' : quest.type === 'side' ? '支线' : '阵营'}
              </span>
              <span className="text-white font-bold text-sm">{quest.nameCn}</span>
              {quest.completed && <span className="text-green-400 text-xs">已完成</span>}
              {!quest.active && !quest.completed && <span className="text-gray-500 text-xs">未激活</span>}
            </div>
            <p className="text-gray-400 text-xs mb-2">{quest.description}</p>
            {quest.active && (
              <div className="space-y-1">
                {quest.objectives.map((obj, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs">
                    <span className={obj.completed ? 'text-green-400' : 'text-gray-400'}>
                      {obj.completed ? '◉' : '◯'}
                    </span>
                    <span className={obj.completed ? 'text-green-300 line-through' : 'text-gray-300'}>
                      {obj.description} ({obj.current}/{obj.required})
                    </span>
                  </div>
                ))}
              </div>
            )}
            <div className="text-xs text-yellow-400/70 mt-1.5">
              奖励: {quest.rewards.exp} 经验 · {quest.rewards.gold} 金币
              {quest.rewards.items && ` · ${quest.rewards.items.join(', ')}`}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Map panel
function MapPanel({ state, onClose }: { state: GameState; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-20 flex items-center justify-center pointer-events-auto" onClick={onClose}>
      <div className="w-128 max-w-lg rounded-xl p-4" onClick={e => e.stopPropagation()} style={{
        background: 'linear-gradient(180deg, rgba(10,10,35,0.95) 0%, rgba(15,15,45,0.95) 100%)',
        border: '1px solid rgba(68,136,255,0.3)',
        boxShadow: '0 0 40px rgba(0,0,0,0.8)',
      }}>
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-blue-200 font-bold text-lg">艾瑟兰大陆</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white text-xl">&times;</button>
        </div>
        <div className="relative w-full h-72 rounded-lg overflow-hidden" style={{
          background: 'linear-gradient(135deg, #0a1a0a, #1a2a1a, #0a0a1a)',
        }}>
          {/* Zone labels */}
          {
            [
              { name: '星穹村', x: '50%', y: '45%', color: '#4488ff' },
              { name: '圣光平原', x: '50%', y: '20%', color: '#ffdd44' },
              { name: '银月森林', x: '15%', y: '45%', color: '#44ff88' },
              { name: '暗影峡谷', x: '85%', y: '45%', color: '#8844cc' },
              { name: '远古遗迹', x: '50%', y: '80%', color: '#ff8844' },
            ].map(zone => (
              <div
                key={zone.name}
                className="absolute text-xs font-bold"
                style={{
                  left: zone.x,
                  top: zone.y,
                  transform: 'translate(-50%, -50%)',
                  color: zone.color,
                  textShadow: `0 0 8px ${zone.color}`,
                }}
              >
                {zone.name}
                <div className="w-3 h-3 rounded-full mx-auto mt-0.5" style={{
                  background: zone.color,
                  opacity: 0.5,
                  boxShadow: `0 0 8px ${zone.color}`,
                }} />
              </div>
            ))
          }
          {/* Player position */}
          <div
            className="absolute w-3 h-3 rounded-full bg-blue-400 animate-pulse"
            style={{
              left: `${50 + state.player.position.x * 0.3}%`,
              top: `${45 + state.player.position.z * 0.3}%`,
              transform: 'translate(-50%, -50%)',
              boxShadow: '0 0 10px #4488ff',
            }}
          />
          {/* Paths */}
          <svg className="absolute inset-0 w-full h-full" style={{ opacity: 0.3 }}>
            <line x1="50%" y1="45%" x2="50%" y2="20%" stroke="#666" strokeWidth="1" strokeDasharray="4" />
            <line x1="50%" y1="45%" x2="15%" y2="45%" stroke="#666" strokeWidth="1" strokeDasharray="4" />
            <line x1="50%" y1="45%" x2="85%" y2="45%" stroke="#666" strokeWidth="1" strokeDasharray="4" />
            <line x1="50%" y1="45%" x2="50%" y2="80%" stroke="#666" strokeWidth="1" strokeDasharray="4" />
          </svg>
        </div>
        <div className="flex justify-center gap-4 mt-2 text-xs text-gray-400">
          <span><span className="text-blue-400">●</span> 你的位置</span>
          <span><span className="text-yellow-400">●</span> 任务目标</span>
          <span><span className="text-red-400">●</span> 危险区域</span>
        </div>
      </div>
    </div>
  );
}

// Dialogue panel
function DialoguePanel({ dialogue, onOption }: { dialogue: { npcName: string; text: string; options?: { text: string; action: string }[] }; onOption: (action: string) => void }) {
  return (
    <div className="fixed bottom-28 left-1/2 -translate-x-1/2 w-full max-w-xl pointer-events-auto px-4">
      <div className="rounded-xl p-4" style={{
        background: 'linear-gradient(180deg, rgba(10,10,35,0.95) 0%, rgba(15,15,45,0.95) 100%)',
        border: '1px solid rgba(68,136,255,0.3)',
        boxShadow: '0 0 30px rgba(0,0,0,0.5)',
      }}>
        <div className="text-blue-300 font-bold mb-2">{dialogue.npcName}</div>
        <p className="text-gray-200 text-sm mb-3 leading-relaxed">{dialogue.text}</p>
        <div className="flex gap-2">
          {dialogue.options?.map((opt, i) => (
            <button
              key={i}
              onClick={() => onOption(opt.action)}
              className="px-4 py-1.5 rounded-lg text-sm transition-all hover:scale-105"
              style={{
                background: opt.action === 'leave' ? 'rgba(100,100,150,0.3)' : 'rgba(68,136,255,0.2)',
                border: `1px solid ${opt.action === 'leave' ? 'rgba(100,100,150,0.3)' : 'rgba(68,136,255,0.3)'}`,
                color: opt.action === 'leave' ? '#9ca3af' : '#93c5fd',
              }}
            >
              {opt.text}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// Settings Panel
function SettingsPanel({ settings, onUpdate, onClose }: { settings: GameSettings; onUpdate: (s: Partial<GameSettings>) => void; onClose: () => void }) {
  const [tab, setTab] = useState<'graphics' | 'audio' | 'controls'>('graphics');
  const qualityLabels: Record<string, string> = { low: '标准', medium: '高清', high: '超清', epic: '史诗' };
  const resLabels: Record<string, string> = { '720p': '720P', '1080p': '1080P', '2k': '2K', '4k': '4K' };
  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center pointer-events-auto" onClick={onClose}>
      <div className="w-[480px] max-h-[520px] rounded-xl overflow-hidden" onClick={e => e.stopPropagation()} style={{
        background: 'linear-gradient(180deg, rgba(8,8,30,0.97) 0%, rgba(12,12,40,0.97) 100%)',
        border: '1px solid rgba(68,136,255,0.3)',
        boxShadow: '0 0 60px rgba(0,0,0,0.8), 0 0 20px rgba(68,136,255,0.1)',
      }}>
        {/* Header */}
        <div className="flex justify-between items-center px-5 py-3" style={{ borderBottom: '1px solid rgba(68,136,255,0.2)' }}>
          <h2 className="text-blue-200 font-bold text-lg tracking-wide">⚙️ 设置</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white text-xl">&times;</button>
        </div>
        {/* Tabs */}
        <div className="flex px-4 pt-3 gap-2">
          {(['graphics', 'audio', 'controls'] as const).map((key, label) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className="px-4 py-1.5 rounded-lg text-sm font-bold transition-all"
              style={{
                background: tab === key ? 'rgba(68,136,255,0.2)' : 'rgba(30,30,60,0.5)',
                border: `1px solid ${tab === key ? 'rgba(68,136,255,0.4)' : 'rgba(60,60,100,0.3)'}`,
                color: tab === key ? '#93c5fd' : '#9ca3af',
              }}
            >{label === 0 ? '画面' : label === 1 ? '音效' : '控制'}</button>
          ))}
        </div>
        {/* Content */}
        <div className="p-5 space-y-4 overflow-y-auto" style={{ maxHeight: 380 }}>
          {tab === 'graphics' && (
            <>
              {/* Quality Preset */}
              <div>
                <label className="text-gray-300 text-sm font-bold mb-2 block">画质设置</label>
                <div className="flex gap-2">
                  {(['low', 'medium', 'high', 'epic'] as const).map(q => (
                    <button
                      key={q}
                      onClick={() => onUpdate({ graphicsQuality: q })}
                      className="flex-1 py-2 rounded-lg text-xs font-bold transition-all"
                      style={{
                        background: settings.graphicsQuality === q
                          ? q === 'epic' ? 'linear-gradient(135deg, rgba(255,136,0,0.3), rgba(255,68,0,0.2))' : 'rgba(68,136,255,0.2)'
                          : 'rgba(25,25,50,0.6)',
                        border: `1px solid ${settings.graphicsQuality === q
                          ? q === 'epic' ? 'rgba(255,136,0,0.5)' : 'rgba(68,136,255,0.4)'
                          : 'rgba(60,60,100,0.3)'}`,
                        color: settings.graphicsQuality === q
                          ? q === 'epic' ? '#ffaa44' : '#93c5fd'
                          : '#777',
                      }}
                    >{qualityLabels[q]}</button>
                  ))}
                </div>
              </div>
              {/* Resolution */}
              <div>
                <label className="text-gray-300 text-sm font-bold mb-2 block">渲染分辨率</label>
                <div className="flex gap-2">
                  {(['720p', '1080p', '2k', '4k'] as const).map(r => (
                    <button
                      key={r}
                      onClick={() => onUpdate({ resolution: r })}
                      className="flex-1 py-2 rounded-lg text-xs font-bold transition-all"
                      style={{
                        background: settings.resolution === r ? 'rgba(68,136,255,0.2)' : 'rgba(25,25,50,0.6)',
                        border: `1px solid ${settings.resolution === r ? 'rgba(68,136,255,0.4)' : 'rgba(60,60,100,0.3)'}`,
                        color: settings.resolution === r ? '#93c5fd' : '#777',
                      }}
                    >{resLabels[r]}</button>
                  ))}
                </div>
              </div>
              {/* FPS Limit */}
              <div>
                <label className="text-gray-300 text-sm font-bold mb-2 block">帧率限制</label>
                <div className="flex gap-2">
                  {([30, 60] as const).map(fps => (
                    <button
                      key={fps}
                      onClick={() => onUpdate({ fpsLimit: fps })}
                      className="flex-1 py-2 rounded-lg text-xs font-bold transition-all"
                      style={{
                        background: settings.fpsLimit === fps ? 'rgba(68,136,255,0.2)' : 'rgba(25,25,50,0.6)',
                        border: `1px solid ${settings.fpsLimit === fps ? 'rgba(68,136,255,0.4)' : 'rgba(60,60,100,0.3)'}`,
                        color: settings.fpsLimit === fps ? '#93c5fd' : '#777',
                      }}
                    >{fps} FPS</button>
                  ))}
                </div>
              </div>
              {/* Toggle options */}
              <div className="flex gap-4">
                <label className="flex items-center gap-2 text-sm text-gray-300 cursor-pointer">
                  <input type="checkbox" checked={settings.showDamageNumbers} onChange={e => onUpdate({ showDamageNumbers: e.target.checked })} className="accent-blue-500" />
                  显示伤害数字
                </label>
                <label className="flex items-center gap-2 text-sm text-gray-300 cursor-pointer">
                  <input type="checkbox" checked={settings.showMinimap} onChange={e => onUpdate({ showMinimap: e.target.checked })} className="accent-blue-500" />
                  显示小地图
                </label>
              </div>
            </>
          )}
          {tab === 'audio' && (
            <>
              <VolumeSlider label="主音量" value={settings.masterVolume} onChange={v => onUpdate({ masterVolume: v })} />
              <VolumeSlider label="音乐音量" value={settings.musicVolume} onChange={v => onUpdate({ musicVolume: v })} />
              <VolumeSlider label="音效音量" value={settings.sfxVolume} onChange={v => onUpdate({ sfxVolume: v })} />
              <VolumeSlider label="环境音量" value={settings.ambientVolume} onChange={v => onUpdate({ ambientVolume: v })} />
            </>
          )}
          {tab === 'controls' && (
            <div className="space-y-3">
              <div className="text-gray-300 text-sm font-bold">按键说明</div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {
                  [
                    ['WASD', '移动'], ['右键拖拽', '旋转视角'], ['滚轮', '缩放视角'],
                    ['1-5', '释放技能'], ['Tab', '选择目标'], ['F', '与NPC对话'],
                    ['I', '背包'], ['L', '任务日志'], ['M', '地图'],
                    ['Esc', '设置菜单'], ['Shift', '快跑'], ['空格', '跳跃'],
                  ].map(([key, action]) => (
                    <div key={key} className="flex justify-between items-center p-2 rounded" style={{ background: 'rgba(20,20,50,0.6)', border: '1px solid rgba(60,60,100,0.2)' }}>
                      <span className="text-yellow-300 font-mono">{key}</span>
                      <span className="text-gray-400">{action}</span>
                    </div>
                  ))
                }
              </div>
              <label className="flex items-center gap-2 text-sm text-gray-300 cursor-pointer mt-3">
                <input type="checkbox" checked={settings.touchControlsEnabled} onChange={e => onUpdate({ touchControlsEnabled: e.target.checked })} className="accent-blue-500" />
                启用触摸控制
              </label>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Volume slider component
function VolumeSlider({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-300 font-bold">{label}</span>
        <span className="text-blue-300">{Math.round(value * 100)}%</span>
      </div>
      <input
        type="range"
        min={0}
        max={1}
        step={0.05}
        value={value}
        onChange={e => onChange(parseFloat(e.target.value))}
        className="w-full h-2 rounded-lg appearance-none cursor-pointer"
        style={{
          background: `linear-gradient(90deg, #4488ff ${value * 100}%, #1a1a3a ${value * 100}%)`,
        }}
      />
    </div>
  );
}

// Star Power indicator (top-right, below minimap)
function StarPowerIndicator({ starPower }: { starPower: { basePower: number; maxBasePower: number; purity: number; purityGrade: string; elements: Record<string, number> } }) {
  const purityColors: Record<string, string> = {
    common: '#9ca3af', fine: '#22c55e', rare: '#3b82f6', epic: '#a855f7', legendary: '#f59e0b',
  };
  const purityNames: Record<string, string> = {
    common: '普通', fine: '优秀', rare: '稀有', epic: '史诗', legendary: '传说',
  };
  const elemIcons: Record<string, string> = {
    light: '☀️', shadow: '⭐', fire: '🔥', water: '💧', wind: '💨', earth: '🌍',
  };
  const color = purityColors[starPower.purityGrade as keyof typeof purityColors] || '#9ca3af';
  return (
    <div className="absolute top-48 right-3 pointer-events-auto">
      <div className="rounded-lg p-2 text-xs" style={{
        background: 'rgba(5,5,20,0.85)',
        border: `1px solid ${color}44`,
        minWidth: 120,
      }}>
        <div className="text-center font-bold mb-1" style={{ color }}>星尘之力</div>
        <div className="flex justify-between text-gray-400 mb-1">
          <span>纯度</span>
          <span style={{ color }}>{starPower.purity}% ({purityNames[starPower.purityGrade as keyof typeof purityNames] || '普通'})</span>
        </div>
        <div className="h-1.5 rounded-full overflow-hidden mb-1.5" style={{ background: 'rgba(0,0,0,0.6)' }}>
          <div className="h-full rounded-full transition-all" style={{ width: `${starPower.purity}%`, background: color }} />
        </div>
        <div className="flex justify-between text-gray-400 mb-1">
          <span>星力</span>
          <span className="text-blue-300">{starPower.basePower}/{starPower.maxBasePower}</span>
        </div>
        <div className="flex gap-1 flex-wrap mt-1">
          {Object.entries(starPower.elements).filter(([, v]) => v > 0).map(([elem, val]) => (
            <span key={elem} className="px-1 rounded text-center" style={{ background: 'rgba(20,20,50,0.8)', fontSize: 9 }}>
              {elemIcons[elem as keyof typeof elemIcons] || elem} {val}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// Social panel
function SocialPanel({
  state,
  conversations,
  onlinePlayers,
  selectedConversation,
  setSelectedConversation,
  messageInput,
  setMessageInput,
  onClose,
  onFollow,
  onUnfollow,
  onSendMessage,
  onReadMessage,
  onSendFriendRequest,
  onAcceptFriendRequest,
  onCreateGroup
}: {
  state: GameState;
  conversations: Array<{
    id: string;
    name: string;
    messages: Message[];
    lastMessage: Message;
    unread: boolean;
  }>;
  onlinePlayers: Array<{
    id: string;
    name: string;
    isFollowing: boolean;
  }>;
  selectedConversation: string | null;
  setSelectedConversation: (id: string | null) => void;
  messageInput: string;
  setMessageInput: (text: string) => void;
  onClose: () => void;
  onFollow: (playerId: string, playerName: string) => void;
  onUnfollow: (playerId: string, playerName: string) => void;
  onSendMessage: (recipientId: string, recipientName: string, content: string) => void;
  onReadMessage: (messageId: string) => void;
  onSendFriendRequest?: (playerId: string, playerName: string) => void;
  onAcceptFriendRequest?: (playerId: string, playerName: string) => void;
  onCreateGroup?: (groupName: string, memberIds: string[]) => void;
}) {
  const [activeTab, setActiveTab] = useState<'messages' | 'players' | 'friends' | 'groups'>('messages');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [selectedConversation, state.messages]);

  const selectedConv = conversations.find(c => c.id === selectedConversation);

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center pointer-events-auto" onClick={onClose}>
      <div className="w-[600px] max-h-[600px] rounded-xl overflow-hidden" onClick={e => e.stopPropagation()} style={{
        background: 'linear-gradient(180deg, rgba(8,8,30,0.97) 0%, rgba(12,12,40,0.97) 100%)',
        border: '1px solid rgba(68,136,255,0.3)',
        boxShadow: '0 0 60px rgba(0,0,0,0.8), 0 0 20px rgba(68,136,255,0.1)',
      }}>
        {/* Header */}
        <div className="flex justify-between items-center px-5 py-3" style={{ borderBottom: '1px solid rgba(68,136,255,0.2)' }}>
          <h2 className="text-blue-200 font-bold text-lg tracking-wide">👥 社交</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white text-xl">&times;</button>
        </div>
        
        {/* Tabs */}
        <div className="flex px-4 pt-3 gap-2">
          <button
            onClick={() => setActiveTab('messages')}
            className="px-4 py-1.5 rounded-lg text-sm font-bold transition-all"
            style={{
              background: activeTab === 'messages' ? 'rgba(68,136,255,0.2)' : 'rgba(30,30,60,0.5)',
              border: `1px solid ${activeTab === 'messages' ? 'rgba(68,136,255,0.4)' : 'rgba(60,60,100,0.3)'}`,
              color: activeTab === 'messages' ? '#93c5fd' : '#9ca3af',
            }}
          >消息</button>
          <button
            onClick={() => setActiveTab('players')}
            className="px-4 py-1.5 rounded-lg text-sm font-bold transition-all"
            style={{
              background: activeTab === 'players' ? 'rgba(68,136,255,0.2)' : 'rgba(30,30,60,0.5)',
              border: `1px solid ${activeTab === 'players' ? 'rgba(68,136,255,0.4)' : 'rgba(60,60,100,0.3)'}`,
              color: activeTab === 'players' ? '#93c5fd' : '#9ca3af',
            }}
          >在线玩家</button>
          <button
            onClick={() => setActiveTab('friends')}
            className="px-4 py-1.5 rounded-lg text-sm font-bold transition-all"
            style={{
              background: activeTab === 'friends' ? 'rgba(68,136,255,0.2)' : 'rgba(30,30,60,0.5)',
              border: `1px solid ${activeTab === 'friends' ? 'rgba(68,136,255,0.4)' : 'rgba(60,60,100,0.3)'}`,
              color: activeTab === 'friends' ? '#93c5fd' : '#9ca3af',
            }}
          >好友</button>
          <button
            onClick={() => setActiveTab('groups')}
            className="px-4 py-1.5 rounded-lg text-sm font-bold transition-all"
            style={{
              background: activeTab === 'groups' ? 'rgba(68,136,255,0.2)' : 'rgba(30,30,60,0.5)',
              border: `1px solid ${activeTab === 'groups' ? 'rgba(68,136,255,0.4)' : 'rgba(60,60,100,0.3)'}`,
              color: activeTab === 'groups' ? '#93c5fd' : '#9ca3af',
            }}
          >群组</button>
        </div>
        
        {/* Content */}
        <div className="p-4 h-[500px] flex">
          {/* Left panel - conversations/players/friends/groups */}
          <div className="w-1/3 border-r border-gray-700/50 pr-4 overflow-y-auto">
            {activeTab === 'messages' ? (
              <div className="space-y-2">
                {conversations.length === 0 ? (
                  <div className="text-center text-gray-500 text-sm py-8">暂无消息</div>
                ) : (
                  conversations.map(conv => (
                    <div
                      key={conv.id}
                      onClick={() => setSelectedConversation(conv.id)}
                      className={`p-3 rounded-lg cursor-pointer transition-all ${
                        selectedConversation === conv.id ? 'bg-blue-900/30 border border-blue-500/30' : 'hover:bg-gray-800/30'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div className="font-bold text-white text-sm">{conv.name}</div>
                        <div className="text-xs text-gray-400">
                          {new Date(conv.lastMessage.timestamp).toLocaleTimeString()}
                        </div>
                      </div>
                      <div className="text-xs text-gray-400 mt-1 line-clamp-1">
                        {conv.lastMessage.senderId === state.player.id ? '我: ' : ''}
                        {conv.lastMessage.content}
                      </div>
                      {conv.unread && (
                        <div className="w-2 h-2 rounded-full bg-blue-500 absolute top-4 right-4" />
                      )}
                    </div>
                  ))
                )}
              </div>
            ) : activeTab === 'players' ? (
              <div className="space-y-2">
                {onlinePlayers.length === 0 ? (
                  <div className="text-center text-gray-500 text-sm py-8">暂无在线玩家</div>
                ) : (
                  onlinePlayers.map(player => (
                    <div key={player.id} className="p-3 rounded-lg hover:bg-gray-800/30">
                      <div className="flex justify-between items-center">
                        <div className="font-bold text-white text-sm">{player.name}</div>
                        {player.isFollowing ? (
                          <button
                            onClick={() => onUnfollow(player.id, player.name)}
                            className="px-2 py-1 text-xs rounded bg-gray-700/50 text-gray-300 hover:bg-gray-600/50"
                          >
                            已关注
                          </button>
                        ) : (
                          <button
                            onClick={() => onFollow(player.id, player.name)}
                            className="px-2 py-1 text-xs rounded bg-blue-600/50 text-white hover:bg-blue-500/50"
                          >
                            关注
                          </button>
                        )}
                      </div>
                      <div className="flex gap-2 mt-1">
                        <button
                          onClick={() => {
                            setSelectedConversation(player.id);
                            setActiveTab('messages');
                          }}
                          className="px-2 py-0.5 text-xs rounded bg-gray-800/50 text-gray-300 hover:bg-gray-700/50"
                        >
                          私信
                        </button>
                        {onSendFriendRequest && (
                          <button
                            onClick={() => onSendFriendRequest(player.id, player.name)}
                            className="px-2 py-0.5 text-xs rounded bg-green-800/50 text-green-300 hover:bg-green-700/50"
                          >
                            加好友
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            ) : activeTab === 'friends' ? (
              <div className="space-y-2">
                {state.player.social.friends.length === 0 ? (
                  <div className="text-center text-gray-500 text-sm py-8">暂无好友</div>
                ) : (
                  state.player.social.friends.map(friendId => (
                    <div key={friendId} className="p-3 rounded-lg hover:bg-gray-800/30">
                      <div className="flex justify-between items-center">
                        <div className="font-bold text-white text-sm">好友{friendId.split('-')[1]}</div>
                        <button
                          onClick={() => {
                            setSelectedConversation(friendId);
                            setActiveTab('messages');
                          }}
                          className="px-2 py-0.5 text-xs rounded bg-gray-800/50 text-gray-300 hover:bg-gray-700/50"
                        >
                          聊天
                        </button>
                      </div>
                    </div>
                  ))
                )}
                {/* 好友请求示例 */}
                <div className="p-3 rounded-lg bg-yellow-900/20 border border-yellow-500/30">
                  <div className="font-bold text-white text-sm mb-1">好友请求</div>
                  <div className="flex justify-between items-center">
                    <div className="text-gray-300 text-sm">玩家4想加你为好友</div>
                    <div className="flex gap-1">
                      {onAcceptFriendRequest && (
                        <button
                          onClick={() => onAcceptFriendRequest('player-4', '玩家4')}
                          className="px-2 py-0.5 text-xs rounded bg-green-600/50 text-white hover:bg-green-500/50"
                        >
                          接受
                        </button>
                      )}
                      <button
                        className="px-2 py-0.5 text-xs rounded bg-gray-700/50 text-gray-300 hover:bg-gray-600/50"
                      >
                        拒绝
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              // Groups tab
              <div className="space-y-2">
                <div className="p-3 rounded-lg bg-blue-900/20 border border-blue-500/30">
                  <div className="font-bold text-white text-sm mb-2">创建群组</div>
                  <input
                    type="text"
                    placeholder="群组名称"
                    className="w-full bg-gray-800/50 text-white text-sm px-2 py-1 rounded border border-gray-700/50 mb-2"
                  />
                  {onCreateGroup && (
                    <button
                      onClick={() => onCreateGroup('冒险小队', ['player-2', 'player-3'])}
                      className="w-full px-2 py-1.5 text-sm rounded bg-blue-600/50 text-white hover:bg-blue-500/50"
                    >
                      创建群组
                    </button>
                  )}
                </div>
                {/* 群组列表示例 */}
                <div className="p-3 rounded-lg hover:bg-gray-800/30">
                  <div className="font-bold text-white text-sm">冒险小队</div>
                  <div className="text-xs text-gray-400 mt-1">3名成员</div>
                </div>
              </div>
            )}
          </div>
          
          {/* Right panel - message chat */}
          <div className="w-2/3 pl-4 flex flex-col">
            {selectedConversation ? (
              <>
                <div className="flex justify-between items-center mb-4 pb-2 border-b border-gray-700/50">
                  <div className="font-bold text-white">{selectedConv?.name}</div>
                  <div className="text-xs text-gray-400">在线</div>
                </div>
                
                <div className="flex-1 overflow-y-auto space-y-4 mb-4">
                  {selectedConv?.messages.map(msg => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.senderId === state.player.id ? 'justify-end' : 'justify-start'}`}
                      onClick={() => onReadMessage(msg.id)}
                    >
                      <div
                        className={`max-w-[80%] p-3 rounded-lg ${
                          msg.senderId === state.player.id
                            ? 'bg-blue-900/40 text-white'
                            : 'bg-gray-800/40 text-gray-200'
                        }`}
                      >
                        <div className="text-xs font-bold mb-1">
                          {msg.senderId === state.player.id ? '我' : msg.senderName}
                        </div>
                        <div className="text-sm">{msg.content}</div>
                        <div className="text-xs text-gray-400 mt-1 text-right">
                          {new Date(msg.timestamp).toLocaleTimeString()}
                        </div>
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>
                
                {/* 检查是否可以回复 */}
                {activeTab === 'messages' && selectedConv && (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={messageInput}
                      onChange={e => setMessageInput(e.target.value)}
                      onKeyDown={e => {
                        if (e.key === 'Enter' && messageInput.trim() && selectedConv) {
                          // 检查是否可以回复（简单逻辑：如果最后一条消息是对方发送的，或者是第一条消息）
                          const lastMessage = selectedConv.messages[selectedConv.messages.length - 1];
                          const canReply = !lastMessage || lastMessage.senderId !== state.player.id;
                          if (canReply) {
                            onSendMessage(selectedConv.id, selectedConv.name, messageInput.trim());
                            setMessageInput('');
                          }
                        }
                      }}
                      placeholder={selectedConv.messages.length > 0 && selectedConv.messages[selectedConv.messages.length - 1]?.senderId === state.player.id ? '等待对方回复...' : '输入消息...'}
                      disabled={selectedConv.messages.length > 0 && selectedConv.messages[selectedConv.messages.length - 1]?.senderId === state.player.id}
                      className={`flex-1 bg-gray-800/50 text-white text-sm px-3 py-2 rounded border ${selectedConv.messages.length > 0 && selectedConv.messages[selectedConv.messages.length - 1]?.senderId === state.player.id ? 'border-gray-700/50 bg-gray-900/50' : 'border-gray-700/50 focus:outline-none focus:border-blue-500/50'}`}
                    />
                    <button
                      onClick={() => {
                        if (messageInput.trim() && selectedConv) {
                          const lastMessage = selectedConv.messages[selectedConv.messages.length - 1];
                          const canReply = !lastMessage || lastMessage.senderId !== state.player.id;
                          if (canReply) {
                            onSendMessage(selectedConv.id, selectedConv.name, messageInput.trim());
                            setMessageInput('');
                          }
                        }
                      }}
                      disabled={selectedConv.messages.length > 0 && selectedConv.messages[selectedConv.messages.length - 1]?.senderId === state.player.id}
                      className={`px-4 py-2 text-sm rounded ${selectedConv.messages.length > 0 && selectedConv.messages[selectedConv.messages.length - 1]?.senderId === state.player.id ? 'bg-gray-700/50 text-gray-400 cursor-not-allowed' : 'bg-blue-600/50 text-white hover:bg-blue-500/50'}`}
                    >
                      发送
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="flex items-center justify-center h-full text-gray-500 text-sm">
                {activeTab === 'messages' ? '选择一个对话' : 
                 activeTab === 'players' ? '选择一个玩家开始聊天' :
                 activeTab === 'friends' ? '选择一个好友开始聊天' :
                 '选择一个群组开始聊天'}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}