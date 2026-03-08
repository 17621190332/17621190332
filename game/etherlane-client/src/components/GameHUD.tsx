import { useState, useEffect, useCallback, useRef } from 'react';

interface MapEntity {
  id: string;
  type: 'npc' | 'enemy' | 'poi' | 'party' | 'player';
  position: { x: number; y: number };
  name?: string;
  level?: number;
}

interface MinimapHUDProps {
  playerPosition: { x: number; y: number };
  playerRotation?: number;
  entities?: MapEntity[];
  zoneName?: string;
  mapSize?: number;
  viewRange?: number;
  onEntityClick?: (entity: MapEntity) => void;
  expanded?: boolean;
  onToggleExpand?: () => void;
}

export function MinimapHUD({
  playerPosition,
  playerRotation = 0,
  entities = [],
  zoneName = '未知区域',
  mapSize = 180,
  viewRange = 50,
  onEntityClick,
  expanded = false,
  onToggleExpand
}: MinimapHUDProps) {
  const [showLegend, setShowLegend] = useState(false);
  
  const mapScale = mapSize / (viewRange * 2);
  
  const toMapCoords = (pos: { x: number; y: number }) => {
    const relX = pos.x - playerPosition.x + viewRange;
    const relY = pos.y - playerPosition.y + viewRange;
    return {
      x: Math.max(0, Math.min(mapSize, relX * mapScale)),
      y: Math.max(0, Math.min(mapSize, relY * mapScale))
    };
  };

  const ENTITY_COLORS = {
    npc: '#4ade80',
    enemy: '#f87171',
    poi: '#fbbf24',
    party: '#a78bfa',
    player: '#60a5fa'
  };

  const ENTITY_ICONS = {
    npc: '◆',
    enemy: '▲',
    poi: '★',
    party: '●',
    player: '▶'
  };

  return (
    <div className="pointer-events-auto">
      <div 
        className="relative rounded-xl overflow-hidden transition-all duration-300"
        style={{
          width: expanded ? 320 : mapSize,
          height: expanded ? 320 : mapSize,
          background: 'linear-gradient(135deg, rgba(10,10,40,0.95) 0%, rgba(20,20,50,0.9) 100%)',
          border: '1px solid rgba(68,136,255,0.35)',
          boxShadow: '0 0 25px rgba(0,0,0,0.5), inset 0 0 25px rgba(68,136,255,0.06)'
        }}
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />
        
        <div className="absolute top-2 left-2 right-2 flex items-center justify-between z-10">
          <div className="px-2 py-1 rounded-lg" style={{ background: 'rgba(0,0,0,0.5)' }}>
            <span className="text-xs text-slate-300 font-medium">{zoneName}</span>
          </div>
          <button
            onClick={onToggleExpand}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700/50 transition-all"
            style={{ background: 'rgba(0,0,0,0.5)' }}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={expanded ? "M9 9V4.5M9 9H4.5M9 9L3.75 3.75M9 15v4.5M9 15H4.5M9 15l-5.25 5.25M15 9h4.5M15 9V4.5M15 9l5.25-5.25M15 15h4.5M15 15v4.5m0-4.5l5.25 5.25" : "M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15"} />
            </svg>
          </button>
        </div>

        <div className="absolute inset-0 flex items-center justify-center">
          <div 
            className="relative rounded-full overflow-hidden"
            style={{ 
              width: expanded ? 280 : mapSize - 20, 
              height: expanded ? 280 : mapSize - 20,
              background: 'radial-gradient(circle, rgba(30,30,60,0.8) 0%, rgba(10,10,30,0.9) 100%)',
              border: '2px solid rgba(68,136,255,0.2)'
            }}
          >
            <div className="absolute inset-0 opacity-30" style={{
              backgroundImage: 'linear-gradient(rgba(68,136,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(68,136,255,0.1) 1px, transparent 1px)',
              backgroundSize: '20px 20px'
            }} />

            {entities.map((entity) => {
              const pos = toMapCoords(entity.position);
              const size = expanded ? 280 : mapSize - 20;
              const centerX = size / 2;
              const centerY = size / 2;
              
              const distance = Math.sqrt(Math.pow(pos.x - centerX, 2) + Math.pow(pos.y - centerY, 2));
              if (distance > size / 2 - 10) return null;
              
              return (
                <div
                  key={entity.id}
                  className="absolute cursor-pointer hover:scale-125 transition-transform"
                  style={{
                    left: pos.x,
                    top: pos.y,
                    transform: 'translate(-50%, -50%)',
                    color: ENTITY_COLORS[entity.type],
                    fontSize: expanded ? '14px' : '10px',
                    textShadow: `0 0 5px ${ENTITY_COLORS[entity.type]}`
                  }}
                  onClick={() => onEntityClick?.(entity)}
                  title={entity.name}
                >
                  {ENTITY_ICONS[entity.type]}
                </div>
              );
            })}

            <div 
              className="absolute"
              style={{
                left: '50%',
                top: '50%',
                transform: `translate(-50%, -50%) rotate(${playerRotation}deg)`,
                color: ENTITY_COLORS.player,
                fontSize: expanded ? '18px' : '14px',
                textShadow: '0 0 8px rgba(96,165,250,0.8)',
                filter: 'drop-shadow(0 0 3px rgba(96,165,250,0.5))'
              }}
            >
              ▶
            </div>

            <div className="absolute top-1 left-1/2 -translate-x-1/2 text-xs text-slate-500 font-bold">N</div>
            <div className="absolute bottom-1 left-1/2 -translate-x-1/2 text-xs text-slate-500 font-bold">S</div>
            <div className="absolute left-1 top-1/2 -translate-y-1/2 text-xs text-slate-500 font-bold">W</div>
            <div className="absolute right-1 top-1/2 -translate-y-1/2 text-xs text-slate-500 font-bold">E</div>
          </div>
        </div>

        <div className="absolute bottom-2 left-2 text-xs text-slate-400" style={{ background: 'rgba(0,0,0,0.5)', padding: '2px 6px', borderRadius: '4px' }}>
          X: {Math.round(playerPosition.x)} Y: {Math.round(playerPosition.y)}
        </div>

        <button
          onClick={() => setShowLegend(!showLegend)}
          className="absolute bottom-2 right-2 p-1 rounded text-xs text-slate-400 hover:text-white"
          style={{ background: 'rgba(0,0,0,0.5)' }}
        >
          ?
        </button>

        {showLegend && (
          <div className="absolute bottom-8 right-2 p-2 rounded-lg text-xs space-y-1" style={{ background: 'rgba(0,0,0,0.8)' }}>
            <div className="flex items-center gap-2"><span style={{ color: ENTITY_COLORS.player }}>▶</span> 玩家</div>
            <div className="flex items-center gap-2"><span style={{ color: ENTITY_COLORS.npc }}>◆</span> NPC</div>
            <div className="flex items-center gap-2"><span style={{ color: ENTITY_COLORS.enemy }}>▲</span> 敌人</div>
            <div className="flex items-center gap-2"><span style={{ color: ENTITY_COLORS.poi }}>★</span> 兴趣点</div>
            <div className="flex items-center gap-2"><span style={{ color: ENTITY_COLORS.party }}>●</span> 队友</div>
          </div>
        )}
      </div>
    </div>
  );
}

interface Notification {
  id: string;
  message: string;
  type: 'success' | 'warning' | 'error' | 'info' | 'quest' | 'loot' | 'levelup';
  duration: number;
  icon?: string;
  timestamp: number;
}

interface NotificationSystemProps {
  notifications: Notification[];
  onDismiss: (id: string) => void;
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center';
  maxVisible?: number;
}

export function NotificationSystem({
  notifications,
  onDismiss,
  position = 'top-right',
  maxVisible = 5
}: NotificationSystemProps) {
  const visibleNotifications = notifications.slice(0, maxVisible);
  
  const positionClasses = {
    'top-right': 'top-4 right-4',
    'top-left': 'top-4 left-4',
    'bottom-right': 'bottom-4 right-4',
    'bottom-left': 'bottom-4 left-4',
    'top-center': 'top-4 left-1/2 -translate-x-1/2'
  };

  const TYPE_STYLES = {
    success: { bg: 'from-green-600/90 to-green-800/90', border: 'border-green-500/50', icon: '✓' },
    warning: { bg: 'from-yellow-600/90 to-orange-800/90', border: 'border-yellow-500/50', icon: '⚠' },
    error: { bg: 'from-red-600/90 to-red-800/90', border: 'border-red-500/50', icon: '✕' },
    info: { bg: 'from-blue-600/90 to-blue-800/90', border: 'border-blue-500/50', icon: 'ℹ' },
    quest: { bg: 'from-amber-600/90 to-amber-800/90', border: 'border-amber-500/50', icon: '📜' },
    loot: { bg: 'from-purple-600/90 to-purple-800/90', border: 'border-purple-500/50', icon: '💎' },
    levelup: { bg: 'from-cyan-600/90 to-cyan-800/90', border: 'border-cyan-500/50', icon: '⬆' }
  };

  return (
    <div className={`fixed z-50 pointer-events-auto ${positionClasses[position]} space-y-2`}>
      {visibleNotifications.map((notification, index) => {
        const style = TYPE_STYLES[notification.type];
        const progress = ((Date.now() - notification.timestamp) / notification.duration) * 100;
        
        return (
          <div
            key={notification.id}
            className="relative w-80 rounded-xl overflow-hidden animate-slide-in"
            style={{
              background: `linear-gradient(135deg, ${style.bg.split(' ')[0].replace('from-', '')} 0%, ${style.bg.split(' ')[1].replace('to-', '')} 100%)`,
              border: `1px solid ${style.border.replace('border-', '')}`,
              boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
              animationDelay: `${index * 0.1}s`
            }}
          >
            <div className="flex items-center gap-3 p-3">
              <div className="text-2xl">{notification.icon || style.icon}</div>
              <div className="flex-1">
                <p className="text-white text-sm font-medium">{notification.message}</p>
                <p className="text-white/60 text-xs mt-0.5">
                  {new Date(notification.timestamp).toLocaleTimeString()}
                </p>
              </div>
              <button
                onClick={() => onDismiss(notification.id)}
                className="p-1 rounded hover:bg-white/20 transition-colors"
              >
                <svg className="w-4 h-4 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/30">
              <div 
                className="h-full bg-white/50 transition-all duration-100"
                style={{ width: `${100 - progress}%` }}
              />
            </div>
          </div>
        );
      })}

      <style>{`
        @keyframes slide-in {
          from {
            opacity: 0;
            transform: translateX(100%);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-slide-in {
          animation: slide-in 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
}

export function useNotificationSystem(maxNotifications = 10) {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const addNotification = useCallback((message: string, type: Notification['type'] = 'info', duration = 5000, icon?: string) => {
    const id = `notif-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const notification: Notification = {
      id,
      message,
      type,
      duration,
      icon,
      timestamp: Date.now()
    };

    setNotifications(prev => {
      const updated = [...prev, notification];
      return updated.slice(-maxNotifications);
    });

    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, duration);

    return id;
  }, [maxNotifications]);

  const dismissNotification = useCallback((id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  const clearAllNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  return {
    notifications,
    addNotification,
    dismissNotification,
    clearAllNotifications
  };
}

interface PlayerStatusHUDProps {
  hp: number;
  maxHp: number;
  mp: number;
  maxMp: number;
  exp: number;
  expToNext: number;
  level: number;
  playerName?: string;
  compact?: boolean;
}

export function PlayerStatusHUD({
  hp,
  maxHp,
  mp,
  maxMp,
  exp,
  expToNext,
  level,
  playerName,
  compact = false
}: PlayerStatusHUDProps) {
  const hpPercent = (hp / maxHp) * 100;
  const mpPercent = (mp / maxMp) * 100;
  const expPercent = (exp / expToNext) * 100;

  const getHpColor = () => {
    if (hpPercent > 50) return 'linear-gradient(90deg, #22aa22, #44cc44)';
    if (hpPercent > 25) return 'linear-gradient(90deg, #ccaa22, #eedd44)';
    return 'linear-gradient(90deg, #cc2222, #ff4444)';
  };

  return (
    <div className="pointer-events-auto">
      <div 
        className={`relative rounded-xl ${compact ? 'p-2' : 'p-3'}`}
        style={{
          minWidth: compact ? 200 : 280,
          background: 'linear-gradient(135deg, rgba(10,10,40,0.95) 0%, rgba(20,20,50,0.9) 100%)',
          border: '1px solid rgba(68,136,255,0.35)',
          boxShadow: '0 0 25px rgba(0,0,0,0.5), inset 0 0 25px rgba(68,136,255,0.06)'
        }}
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />
        
        <div className="flex items-center gap-2 mb-2">
          <div 
            className={`rounded-lg flex items-center justify-center font-bold ${compact ? 'w-8 h-8 text-sm' : 'w-11 h-11 text-xl'}`}
            style={{
              background: 'linear-gradient(135deg, #1a3a6a, #2a4a8a)',
              border: '1px solid rgba(68,136,255,0.55)'
            }}
          >
            {level}
          </div>
          {playerName && (
            <div>
              <div className="text-white font-bold text-sm">{playerName}</div>
              <div className="text-blue-300 text-xs">Lv.{level}</div>
            </div>
          )}
        </div>

        <div className="space-y-1.5">
          <div>
            <div className="flex justify-between text-xs mb-0.5">
              <span className="text-red-300">HP</span>
              <span className="text-red-200">{Math.floor(hp)}/{maxHp}</span>
            </div>
            <div 
              className={`rounded-full overflow-hidden relative ${compact ? 'h-3' : 'h-4'}`}
              style={{ background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(200,50,50,0.3)' }}
            >
              <div 
                className="h-full rounded-full transition-all duration-300 relative overflow-hidden"
                style={{
                  width: `${hpPercent}%`,
                  background: getHpColor(),
                  boxShadow: '0 0 8px rgba(255,100,100,0.3)'
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent" />
                {hpPercent < 25 && (
                  <div className="absolute inset-0 animate-pulse bg-red-500/30" />
                )}
              </div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs mb-0.5">
              <span className="text-blue-300">MP</span>
              <span className="text-blue-200">{Math.floor(mp)}/{maxMp}</span>
            </div>
            <div 
              className={`rounded-full overflow-hidden relative ${compact ? 'h-2.5' : 'h-3'}`}
              style={{ background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(50,100,200,0.3)' }}
            >
              <div 
                className="h-full rounded-full transition-all duration-300 relative overflow-hidden"
                style={{
                  width: `${mpPercent}%`,
                  background: 'linear-gradient(90deg, #2244cc, #4488ff)',
                  boxShadow: '0 0 8px rgba(68,136,255,0.3)'
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent" />
              </div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs mb-0.5">
              <span className="text-yellow-300">EXP</span>
              <span className="text-yellow-200">{exp}/{expToNext}</span>
            </div>
            <div 
              className={`rounded-full overflow-hidden relative ${compact ? 'h-2' : 'h-2.5'}`}
              style={{ background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(200,200,50,0.2)' }}
            >
              <div 
                className="h-full rounded-full transition-all duration-300 relative overflow-hidden"
                style={{
                  width: `${expPercent}%`,
                  background: 'linear-gradient(90deg, #aa8800, #ffcc44)'
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface DamageNumber {
  id: string;
  value: number;
  type: 'damage' | 'heal' | 'crit' | 'miss' | 'exp' | 'gold';
  position: { x: number; y: number };
  timestamp: number;
}

interface DamageNumberSystemProps {
  numbers: DamageNumber[];
}

export function DamageNumberSystem({ numbers }: DamageNumberSystemProps) {
  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {numbers.map((num) => {
        const age = Date.now() - num.timestamp;
        const opacity = Math.max(0, 1 - age / 1500);
        const translateY = -age / 10;
        
        const colors = {
          damage: 'text-red-400',
          heal: 'text-green-400',
          crit: 'text-yellow-400 text-2xl font-bold',
          miss: 'text-gray-400 text-sm',
          exp: 'text-blue-400',
          gold: 'text-amber-400'
        };

        const prefixes = {
          damage: '-',
          heal: '+',
          crit: '暴击!',
          miss: 'MISS',
          exp: '+',
          gold: '+'
        };

        return (
          <div
            key={num.id}
            className={`absolute font-bold text-xl ${colors[num.type]}`}
            style={{
              left: num.position.x,
              top: num.position.y + translateY,
              opacity,
              transform: `translateX(-50%) scale(${num.type === 'crit' ? 1.5 : 1})`,
              textShadow: '0 0 10px rgba(0,0,0,0.8)'
            }}
          >
            {num.type === 'crit' ? prefixes[num.type] : ''}{num.value}
          </div>
        );
      })}
    </div>
  );
}

export function useDamageNumbers(maxNumbers = 50) {
  const [numbers, setNumbers] = useState<DamageNumber[]>([]);

  const addDamageNumber = useCallback((value: number, type: DamageNumber['type'], position: { x: number; y: number }) => {
    const id = `dmg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const number: DamageNumber = {
      id,
      value,
      type,
      position,
      timestamp: Date.now()
    };

    setNumbers(prev => {
      const updated = [...prev, number];
      return updated.slice(-maxNumbers);
    });

    setTimeout(() => {
      setNumbers(prev => prev.filter(n => n.id !== id));
    }, 1500);

    return id;
  }, [maxNumbers]);

  return { numbers, addDamageNumber };
}

interface TargetInfo {
  name: string;
  level: number;
  hp: number;
  maxHp: number;
  type: 'enemy' | 'npc' | 'player';
  buffs?: { icon: string; name: string; duration: number }[];
}

interface TargetSelectorHUDProps {
  target: TargetInfo | null;
  onSelect?: () => void;
  position?: 'top' | 'bottom';
}

export function TargetSelectorHUD({ target, onSelect, position = 'top' }: TargetSelectorHUDProps) {
  if (!target) return null;

  const hpPercent = (target.hp / target.maxHp) * 100;
  const typeColors = {
    enemy: 'from-red-600/90 to-red-800/90',
    npc: 'from-green-600/90 to-green-800/90',
    player: 'from-blue-600/90 to-blue-800/90'
  };

  return (
    <div 
      className={`fixed left-1/2 -translate-x-1/2 z-40 pointer-events-auto ${position === 'top' ? 'top-20' : 'bottom-32'}`}
      onClick={onSelect}
    >
      <div 
        className="relative rounded-xl p-3 min-w-64 cursor-pointer hover:scale-105 transition-transform"
        style={{
          background: `linear-gradient(135deg, ${typeColors[target.type].split(' ')[0].replace('from-', '')} 0%, ${typeColors[target.type].split(' ')[1].replace('to-', '')} 100%)`,
          border: '1px solid rgba(255,255,255,0.2)',
          boxShadow: '0 10px 25px rgba(0,0,0,0.3)'
        }}
      >
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="text-white font-bold">{target.name}</span>
            <span className="text-white/70 text-sm">Lv.{target.level}</span>
          </div>
          <div className="text-xs text-white/60">
            {target.type === 'enemy' ? '👹' : target.type === 'npc' ? '👤' : '🧑'}
          </div>
        </div>
        
        <div className="relative h-4 rounded-full overflow-hidden" style={{ background: 'rgba(0,0,0,0.4)' }}>
          <div 
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${hpPercent}%`,
              background: hpPercent > 50 ? 'linear-gradient(90deg, #22aa22, #44cc44)' : hpPercent > 25 ? 'linear-gradient(90deg, #ccaa22, #eedd44)' : 'linear-gradient(90deg, #cc2222, #ff4444)'
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs text-white font-bold drop-shadow-lg">{target.hp}/{target.maxHp}</span>
          </div>
        </div>

        {target.buffs && target.buffs.length > 0 && (
          <div className="flex gap-1 mt-2">
            {target.buffs.map((buff, i) => (
              <div key={i} className="w-6 h-6 rounded bg-black/30 flex items-center justify-center text-sm" title={buff.name}>
                {buff.icon}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

interface ChatMessage {
  id: string;
  sender: string;
  content: string;
  channel: 'world' | 'faction' | 'zone' | 'guild' | 'party' | 'system' | 'whisper';
  timestamp: number;
  senderLevel?: number;
}

interface ChatSystemHUDProps {
  messages: ChatMessage[];
  onSend: (message: string, channel: ChatMessage['channel']) => void;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

export function ChatSystemHUD({ messages, onSend, collapsed = false, onToggleCollapse }: ChatSystemHUDProps) {
  const [input, setInput] = useState('');
  const [activeChannel, setActiveChannel] = useState<ChatMessage['channel']>('world');
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages.length]);

  const channelColors = {
    world: 'text-yellow-400',
    faction: 'text-purple-400',
    zone: 'text-green-400',
    guild: 'text-blue-400',
    party: 'text-cyan-400',
    system: 'text-red-400',
    whisper: 'text-pink-400'
  };

  const channelLabels = {
    world: '世界',
    faction: '阵营',
    zone: '区域',
    guild: '公会',
    party: '队伍',
    system: '系统',
    whisper: '私聊'
  };

  const handleSend = () => {
    if (input.trim()) {
      onSend(input.trim(), activeChannel);
      setInput('');
    }
  };

  return (
    <div className="pointer-events-auto w-80">
      <div 
        className="relative rounded-xl overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, rgba(10,10,40,0.95) 0%, rgba(20,20,50,0.9) 100%)',
          border: '1px solid rgba(68,136,255,0.35)',
          boxShadow: '0 0 25px rgba(0,0,0,0.5)'
        }}
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />
        
        <div 
          className="flex items-center justify-between px-3 py-2 border-b border-slate-700/50 cursor-pointer"
          onClick={onToggleCollapse}
        >
          <div className="flex items-center gap-2">
            <span className="text-lg">💬</span>
            <span className="text-slate-200 font-bold text-sm">聊天</span>
          </div>
          <svg className={`w-4 h-4 text-slate-400 transition-transform ${collapsed ? '' : 'rotate-180'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>

        {!collapsed && (
          <>
            <div className="flex gap-1 px-2 py-1 border-b border-slate-700/30">
              {(['world', 'zone', 'guild', 'party'] as const).map((ch) => (
                <button
                  key={ch}
                  onClick={() => setActiveChannel(ch)}
                  className={`px-2 py-0.5 rounded text-xs transition-all ${activeChannel === ch ? 'bg-blue-600/50 text-white' : 'text-slate-400 hover:text-white'}`}
                >
                  {channelLabels[ch]}
                </button>
              ))}
            </div>

            <div ref={chatRef} className="h-40 overflow-y-auto p-2 space-y-1">
              {messages.map((msg) => (
                <div key={msg.id} className="text-xs">
                  <span className="text-slate-500">[{new Date(msg.timestamp).toLocaleTimeString()}]</span>
                  <span className={`${channelColors[msg.channel]} font-medium`}> [{channelLabels[msg.channel]}]</span>
                  <span className="text-blue-300"> {msg.sender}{msg.senderLevel ? `(${msg.senderLevel})` : ''}:</span>
                  <span className="text-slate-200"> {msg.content}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-1 p-2 border-t border-slate-700/30">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="输入消息..."
                className="flex-1 px-2 py-1 rounded bg-slate-800/50 border border-slate-600/50 text-white text-xs placeholder-slate-500 focus:outline-none focus:border-blue-500/50"
              />
              <button
                onClick={handleSend}
                className="px-3 py-1 rounded bg-blue-600/50 text-white text-xs hover:bg-blue-600/70 transition-colors"
              >
                发送
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

interface SkillCooldown {
  id: string;
  name: string;
  icon: string;
  maxCooldown: number;
  currentCooldown: number;
}

interface SkillCooldownIndicatorProps {
  skills: SkillCooldown[];
}

export function SkillCooldownIndicator({ skills }: SkillCooldownIndicatorProps) {
  return (
    <div className="pointer-events-auto flex gap-2">
      {skills.map((skill) => {
        const isOnCooldown = skill.currentCooldown > 0;
        const cooldownPercent = isOnCooldown ? (skill.currentCooldown / skill.maxCooldown) * 100 : 0;

        return (
          <div key={skill.id} className="relative">
            <div 
              className={`w-12 h-12 rounded-lg flex items-center justify-center text-xl transition-all ${isOnCooldown ? 'opacity-50 grayscale' : ''}`}
              style={{
                background: 'linear-gradient(135deg, rgba(30,30,60,0.9) 0%, rgba(40,40,80,0.9) 100%)',
                border: '1px solid rgba(68,136,255,0.3)'
              }}
            >
              {skill.icon}
            </div>
            
            {isOnCooldown && (
              <>
                <div 
                  className="absolute inset-0 rounded-lg bg-black/60"
                  style={{
                    clipPath: `polygon(0 ${cooldownPercent}%, 100% ${cooldownPercent}%, 100% 100%, 0 100%)`
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white font-bold text-sm">{Math.ceil(skill.currentCooldown)}</span>
                </div>
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}
