import { useEffect, useRef } from 'react';

interface QuestObjective {
  id: string;
  description: string;
  current: number;
  required: number;
  completed: boolean;
}

interface Quest {
  id: string;
  name: string;
  nameCn: string;
  type: 'main' | 'side' | 'faction' | 'daily';
  level: number;
  objectives: QuestObjective[];
  rewards: { exp: number; gold: number; items?: string[] };
  isTracked: boolean;
  active: boolean;
  completed: boolean;
}

interface Buff {
  id: string;
  name: string;
  nameCn: string;
  icon: string;
  type: 'buff' | 'debuff';
  duration: number;
  maxDuration: number;
  stacks: number;
}

interface PartyMember {
  id: string;
  name: string;
  level: number;
  class: string;
  hp: number;
  maxHp: number;
  mp: number;
  maxMp: number;
  isLeader: boolean;
  isOnline: boolean;
}

export function QuestTrackerHUD({ 
  quests, 
  onToggleTrack, 
  onQuestClick,
  maxTracked = 3,
  collapsed = false,
  onToggleCollapse
}: { 
  quests: Quest[]; 
  onToggleTrack?: (questId: string) => void;
  onQuestClick?: (questId: string) => void;
  maxTracked?: number;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}) {
  const trackedQuests = quests.filter(q => q.isTracked && q.active && !q.completed);

  const typeColors = {
    main: { bg: 'from-amber-500 to-orange-600', text: '#fbbf24' },
    side: { bg: 'from-blue-500 to-indigo-600', text: '#60a5fa' },
    faction: { bg: 'from-purple-500 to-pink-600', text: '#c084fc' },
    daily: { bg: 'from-green-500 to-emerald-600', text: '#4ade80' },
  };

  const typeLabels = { main: '主线', side: '支线', faction: '阵营', daily: '日常' };
  const typeIcons = { main: '📜', side: '📋', faction: '⚔️', daily: '🔄' };

  return (
    <div className="w-72 pointer-events-auto">
      <div 
        className="
          relative bg-gradient-to-br from-slate-900/95 to-slate-800/95 
          border border-slate-700/50 rounded-xl 
          shadow-2xl backdrop-blur-xl overflow-hidden
        "
        style={{ boxShadow: '0 20px 40px -12px rgba(0,0,0,0.6), 0 0 0 1px rgba(148,163,184,0.1), inset 0 1px 0 rgba(255,255,255,0.05)' }}
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 via-blue-500 to-purple-500" />
        
        <div 
          className="relative flex items-center justify-between px-4 py-3 border-b border-slate-700/50 cursor-pointer"
          onClick={onToggleCollapse}
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-600/20 flex items-center justify-center border border-amber-500/30">
              <span className="text-lg">📜</span>
            </div>
            <div>
              <h3 className="font-bold text-slate-200 text-sm">任务追踪</h3>
              <p className="text-xs text-slate-500">{trackedQuests.length}/{maxTracked} 个进行中</p>
            </div>
          </div>
          <button className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700/50 transition-all">
            <svg className={`w-4 h-4 transition-transform ${collapsed ? '' : 'rotate-180'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>

        {!collapsed && (
          <div className="relative p-3 space-y-3 max-h-80 overflow-y-auto">
            {trackedQuests.length === 0 ? (
              <div className="text-center py-6">
                <div className="text-3xl mb-2 opacity-50">📋</div>
                <p className="text-slate-400 text-xs">没有追踪中的任务</p>
              </div>
            ) : (
              <>
                {trackedQuests.map((quest) => (
                  <div key={quest.id} className="relative bg-slate-800/50 rounded-lg border border-slate-700/50 overflow-hidden">
                    <div className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${typeColors[quest.type].bg}`} />
                    <div className="pl-3 pr-2 py-2">
                      <div className="flex items-start justify-between gap-2">
                        <button onClick={() => onQuestClick?.(quest.id)} className="flex-1 text-left">
                          <div className="flex items-center gap-1.5 mb-0.5">
                            <span className="px-1.5 py-0.5 rounded text-xs font-bold" style={{ background: typeColors[quest.type].text + '33', color: typeColors[quest.type].text }}>
                              {typeIcons[quest.type]} {typeLabels[quest.type]}
                            </span>
                            <span className="text-xs text-slate-500">Lv.{quest.level}</span>
                          </div>
                          <h4 className="font-semibold text-xs text-slate-200">{quest.nameCn}</h4>
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); onToggleTrack?.(quest.id); }}
                          className="p-1 rounded text-amber-500 hover:text-amber-400 hover:bg-amber-500/10 transition-colors"
                          title="取消追踪"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                      <div className="mt-2 space-y-1.5">
                        {quest.objectives.map((obj) => (
                          <div key={obj.id} className="flex items-center gap-2">
                            <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 text-xs ${obj.completed ? 'bg-green-500 text-white' : 'bg-slate-700 text-slate-400'}`}>
                              {obj.completed ? '✓' : obj.current}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className={`text-xs ${obj.completed ? 'text-slate-500 line-through' : 'text-slate-300'}`}>{obj.description}</p>
                              <div className="mt-0.5">
                                <div className="h-1 bg-slate-700 rounded-full overflow-hidden">
                                  <div className={`h-full rounded-full transition-all ${obj.completed ? 'bg-green-500' : 'bg-gradient-to-r from-blue-500 to-purple-500'}`} style={{ width: `${Math.min(100, (obj.current / obj.required) * 100)}%` }} />
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export function PlayerStatsHUD({ player }: { 
  player: { 
    level: number;
    hp: number; maxHp: number;
    mp: number; maxMp: number;
    exp: number; expToNext: number;
    attack: number; defense: number; speed: number;
    critRate: number; critDamage: number;
  }; 
}) {
  const hpPercent = (player.hp / player.maxHp) * 100;
  const mpPercent = (player.mp / player.maxMp) * 100;
  const expPercent = (player.exp / player.expToNext) * 100;

  return (
    <div className="pointer-events-auto">
      <div className="rounded-xl p-3 min-w-64" style={{
        background: 'linear-gradient(135deg, rgba(10,10,40,0.92) 0%, rgba(20,20,50,0.88) 100%)',
        border: '1px solid rgba(68,136,255,0.35)',
        boxShadow: '0 0 25px rgba(0,0,0,0.5), inset 0 0 25px rgba(68,136,255,0.06)',
      }}>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl font-bold" style={{
              background: 'linear-gradient(135deg, #1a3a6a, #2a4a8a)',
              border: '1px solid rgba(68,136,255,0.55)',
            }}>
              {player.level}
            </div>
            <div>
              <div className="text-white font-bold text-sm">玩家信息</div>
              <div className="text-blue-300 text-xs">详细属性</div>
            </div>
          </div>
        </div>
        
        <div className="mb-1.5">
          <div className="flex justify-between text-xs mb-0.5">
            <span className="text-red-300">HP</span>
            <span className="text-red-200">{Math.floor(player.hp)}/{player.maxHp}</span>
          </div>
          <div className="h-4 rounded-full overflow-hidden" style={{ background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(200,50,50,0.3)' }}>
            <div className="h-full rounded-full transition-all duration-300" style={{
              width: `${hpPercent}%`,
              background: hpPercent > 50 ? 'linear-gradient(90deg, #22aa22, #44cc44)' : hpPercent > 25 ? 'linear-gradient(90deg, #ccaa22, #eedd44)' : 'linear-gradient(90deg, #cc2222, #ff4444)',
              boxShadow: '0 0 8px rgba(255,100,100,0.3)',
            }} />
          </div>
        </div>
        
        <div className="mb-1.5">
          <div className="flex justify-between text-xs mb-0.5">
            <span className="text-blue-300">MP</span>
            <span className="text-blue-200">{Math.floor(player.mp)}/{player.maxMp}</span>
          </div>
          <div className="h-3 rounded-full overflow-hidden" style={{ background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(50,100,200,0.3)' }}>
            <div className="h-full rounded-full transition-all duration-300" style={{
              width: `${mpPercent}%`,
              background: 'linear-gradient(90deg, #2244cc, #4488ff)',
              boxShadow: '0 0 8px rgba(68,136,255,0.3)',
            }} />
          </div>
        </div>
        
        <div className="mb-2">
          <div className="flex justify-between text-xs mb-0.5">
            <span className="text-yellow-300">EXP</span>
            <span className="text-yellow-200">{player.exp}/{player.expToNext}</span>
          </div>
          <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(200,200,50,0.2)' }}>
            <div className="h-full rounded-full transition-all duration-300" style={{
              width: `${expPercent}%`,
              background: 'linear-gradient(90deg, #aa8800, #ffcc44)',
            }} />
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="text-center p-1.5 rounded" style={{ background: 'rgba(30,30,60,0.6)' }}>
            <div className="text-gray-400">攻击</div>
            <div className="text-red-300 font-bold">{player.attack}</div>
          </div>
          <div className="text-center p-1.5 rounded" style={{ background: 'rgba(30,30,60,0.6)' }}>
            <div className="text-gray-400">防御</div>
            <div className="text-green-300 font-bold">{player.defense}</div>
          </div>
          <div className="text-center p-1.5 rounded" style={{ background: 'rgba(30,30,60,0.6)' }}>
            <div className="text-gray-400">速度</div>
            <div className="text-cyan-300 font-bold">{player.speed}</div>
          </div>
          <div className="text-center p-1.5 rounded" style={{ background: 'rgba(30,30,60,0.6)' }}>
            <div className="text-gray-400">暴击</div>
            <div className="text-orange-300 font-bold">{(player.critRate * 100).toFixed(1)}%</div>
          </div>
          <div className="text-center p-1.5 rounded" style={{ background: 'rgba(30,30,60,0.6)' }}>
            <div className="text-gray-400">暴伤</div>
            <div className="text-yellow-300 font-bold">{(player.critDamage * 100).toFixed(0)}%</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PartyHUD({ members }: { members: PartyMember[] }) {
  if (members.length === 0) return null;

  return (
    <div className="w-56 pointer-events-auto">
      <div className="rounded-xl p-2" style={{
        background: 'linear-gradient(135deg, rgba(10,10,40,0.9) 0%, rgba(20,20,50,0.85) 100%)',
        border: '1px solid rgba(68,136,255,0.25)',
      }}>
        <div className="flex items-center gap-2 mb-2 px-1">
          <span className="text-lg">👥</span>
          <span className="text-slate-200 font-bold text-sm">队伍 ({members.length}/5)</span>
        </div>
        <div className="space-y-1.5">
          {members.map((member) => (
            <div key={member.id} className="flex items-center gap-2 p-1.5 rounded-lg" style={{ background: 'rgba(30,30,60,0.5)' }}>
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${member.isLeader ? 'bg-amber-600/30 border border-amber-500/50' : 'bg-slate-700/50'}`}>
                {member.isLeader ? '👑' : member.level}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="text-slate-200 text-xs font-medium truncate">{member.name}</span>
                  <span className="text-slate-400 text-xs">{member.class}</span>
                </div>
                <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden mt-0.5">
                  <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500" style={{ width: `${(member.hp / member.maxHp) * 100}%` }} />
                </div>
                <div className="h-1 bg-slate-700 rounded-full overflow-hidden mt-0.5">
                  <div className="h-full bg-gradient-to-r from-blue-500 to-indigo-500" style={{ width: `${(member.mp / member.maxMp) * 100}%` }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function BuffBar({ buffs }: { buffs: Buff[] }) {
  if (buffs.length === 0) return null;

  return (
    <div className="pointer-events-auto flex flex-wrap gap-1.5">
      {buffs.map((buff) => {
        const percent = (buff.duration / buff.maxDuration) * 100;
        return (
          <div key={buff.id} className="relative" title={`${buff.nameCn}\n${buff.duration}秒剩余`}>
            <div className={`w-11 h-11 rounded-lg flex items-center justify-center text-xl ${buff.type === 'buff' ? 'bg-green-900/40 border border-green-500/40' : 'bg-red-900/40 border border-red-500/40'}`}>
              {buff.icon}
              {buff.stacks > 1 && (
                <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-blue-600 text-white text-xs flex items-center justify-center font-bold">{buff.stacks}</span>
              )}
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-1 rounded-b-lg overflow-hidden">
              <div className={`h-full transition-all ${buff.type === 'buff' ? 'bg-green-500' : 'bg-red-500'}`} style={{ width: `${percent}%` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function CombatLogHUD({ logs }: { logs: { id: string; type: 'damage' | 'heal' | 'crit' | 'miss' | 'info'; text: string; timestamp: number }[] }) {
  const logRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [logs.length]);

  const typeColors = {
    damage: 'text-red-400',
    heal: 'text-green-400',
    crit: 'text-orange-400',
    miss: 'text-gray-400',
    info: 'text-blue-400',
  };

  return (
    <div className="w-64 pointer-events-auto">
      <div className="rounded-xl overflow-hidden" style={{
        background: 'rgba(5,5,20,0.85)',
        border: '1px solid rgba(68,136,255,0.15)',
      }}>
        <div className="flex items-center justify-between px-3 py-1.5" style={{ background: 'rgba(20,20,50,0.9)', borderBottom: '1px solid rgba(68,136,255,0.1)' }}>
          <span className="text-slate-300 text-xs font-bold">战斗记录</span>
        </div>
        <div ref={logRef} className="px-2 py-1.5 overflow-y-auto text-xs space-y-0.5" style={{ maxHeight: 120 }}>
          {logs.slice(-20).map((log) => (
            <div key={log.id} className={typeColors[log.type]}>{log.text}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function MountHUD({ mount }: { mount: { name: string; nameCn: string; speedBonus: number; isActive: boolean } | null }) {
  if (!mount || !mount.isActive) return null;

  return (
    <div className="pointer-events-auto">
      <div className="rounded-lg px-3 py-1.5 flex items-center gap-2" style={{
        background: 'linear-gradient(135deg, rgba(10,10,40,0.9) 0%, rgba(20,20,50,0.85) 100%)',
        border: '1px solid rgba(68,136,255,0.25)',
      }}>
        <span className="text-lg">🐎</span>
        <div>
          <div className="text-slate-200 text-xs font-medium">{mount.nameCn}</div>
          <div className="text-green-300 text-xs">速度 +{mount.speedBonus}%</div>
        </div>
      </div>
    </div>
  );
}

export function TutorialGuide({ 
  step, 
  onNext, 
  onSkip, 
  onPrev 
}: { 
  step: number; 
  onNext: () => void; 
  onSkip: () => void; 
  onPrev: () => void; 
}) {
  const tutorials = [
    { title: '欢迎来到艾瑟兰！', content: '这是一个充满奇幻与冒险的世界。让我们开始你的旅程吧！', target: null, icon: '✨' },
    { title: '移动控制', content: '使用 WASD 键移动你的角色，鼠标右键拖拽旋转视角。', target: 'move', icon: '🎮' },
    { title: '战斗系统', content: '使用数字键 1-5 释放技能，Tab 键选择目标。', target: 'combat', icon: '⚔️' },
    { title: '任务系统', content: '按 L 键查看任务列表，与 NPC 对话接取任务。', target: 'quest', icon: '📜' },
    { title: '准备出发！', content: '你已经掌握了基本操作，现在开始你的冒险吧！', target: null, icon: '🚀' },
  ];

  const current = tutorials[step];
  if (!current) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
      <div className="pointer-events-auto max-w-md">
        <div className="rounded-2xl p-6" style={{
          background: 'linear-gradient(180deg, rgba(8,8,30,0.98) 0%, rgba(12,12,40,0.98) 100%)',
          border: '1px solid rgba(68,136,255,0.4)',
          boxShadow: '0 0 60px rgba(0,0,0,0.8), 0 0 20px rgba(68,136,255,0.1)',
        }}>
          <div className="text-center mb-4">
            <div className="text-5xl mb-3">{current.icon}</div>
            <h2 className="text-xl font-bold text-slate-100 mb-2">{current.title}</h2>
            <p className="text-slate-300 text-sm">{current.content}</p>
          </div>
          
          <div className="flex justify-center gap-1 mb-4">
            {tutorials.map((_, i) => (
              <div key={i} className={`w-2 h-2 rounded-full transition-all ${i === step ? 'w-6 bg-blue-500' : 'bg-slate-600'}`} />
            ))}
          </div>

          <div className="flex gap-2">
            {step > 0 && (
              <button onClick={onPrev} className="flex-1 py-2 rounded-lg text-sm text-slate-300 hover:text-white transition-all" style={{ background: 'rgba(60,60,100,0.5)', border: '1px solid rgba(100,100,150,0.3)' }}>
                上一步
              </button>
            )}
            <button onClick={onSkip} className="py-2 px-4 rounded-lg text-sm text-slate-400 hover:text-slate-200 transition-all">
              跳过教程
            </button>
            {step < tutorials.length - 1 ? (
              <button onClick={onNext} className="flex-1 py-2 rounded-lg text-sm font-bold text-white transition-all hover:scale-105" style={{ background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)', border: '1px solid rgba(96,165,250,0.5)' }}>
                下一步
              </button>
            ) : (
              <button onClick={onSkip} className="flex-1 py-2 rounded-lg text-sm font-bold text-white transition-all hover:scale-105" style={{ background: 'linear-gradient(135deg, #22c55e, #16a34a)', border: '1px solid rgba(74,222,128,0.5)' }}>
                开始游戏！
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function LoginBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0" style={{
        background: 'radial-gradient(ellipse at 30% 20%, rgba(59,130,246,0.15) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(139,92,246,0.15) 0%, transparent 50%), linear-gradient(180deg, #0a0a1a 0%, #0f0f2a 50%, #0a0a1a 100%)',
      }} />
      
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 100 }).map((_, i) => (
          <div key={i} className="absolute rounded-full bg-white" style={{
            width: Math.random() * 3 + 1,
            height: Math.random() * 3 + 1,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            opacity: Math.random() * 0.8 + 0.2,
            animation: `twinkle ${Math.random() * 3 + 2}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 2}s`,
          }} />
        ))}
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-64" style={{
        background: 'linear-gradient(0deg, rgba(10,10,40,0.8) 0%, transparent 100%)',
      }} />

      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.2); }
        }
      `}</style>
    </div>
  );
}
