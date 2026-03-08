import { useState } from 'react';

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
  rewards: {
    exp: number;
    gold: number;
    items?: string[];
  };
  isTracked: boolean;
}

interface QuestTrackerProps {
  quests: Quest[];
  onToggleTrack?: (questId: string) => void;
  onQuestClick?: (questId: string) => void;
  maxTracked?: number;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

const TYPE_COLORS = {
  main: 'from-amber-500 to-orange-600',
  side: 'from-blue-500 to-indigo-600',
  faction: 'from-purple-500 to-pink-600',
  daily: 'from-green-500 to-emerald-600',
};

const TYPE_LABELS = {
  main: '主线',
  side: '支线',
  faction: '阵营',
  daily: '日常',
};

const TYPE_ICONS = {
  main: '📜',
  side: '📋',
  faction: '⚔️',
  daily: '🔄',
};

const sampleQuests: Quest[] = [
  {
    id: 'q1',
    name: 'The Beginner\'s Journey',
    nameCn: '新手的旅程',
    type: 'main',
    level: 1,
    isTracked: true,
    objectives: [
      { id: 'o1', description: '与长老奥尔德里克对话', current: 1, required: 1, completed: true },
      { id: 'o2', description: '消灭5只哥布林', current: 3, required: 5, completed: false },
      { id: 'o3', description: '向长老报告', current: 0, required: 1, completed: false },
    ],
    rewards: { exp: 500, gold: 100, items: ['新手之剑'] },
  },
  {
    id: 'q2',
    name: 'Herb Gathering',
    nameCn: '采集草药',
    type: 'side',
    level: 3,
    isTracked: true,
    objectives: [
      { id: 'o4', description: '采集3株治疗草', current: 1, required: 3, completed: false },
    ],
    rewards: { exp: 200, gold: 50 },
  },
  {
    id: 'q3',
    name: 'Shadow Hunt',
    nameCn: '暗影狩猎',
    type: 'daily',
    level: 5,
    isTracked: false,
    objectives: [
      { id: 'o5', description: '消灭10只暗影生物', current: 0, required: 10, completed: false },
    ],
    rewards: { exp: 800, gold: 200, items: ['暗影精华'] },
  },
];

export function QuestTracker({ 
  quests = sampleQuests, 
  onToggleTrack, 
  onQuestClick,
  maxTracked = 3,
  collapsed = false,
  onToggleCollapse
}: QuestTrackerProps) {
  const [showAll, setShowAll] = useState(false);
  
  const trackedQuests = quests.filter(q => q.isTracked);
  const otherQuests = quests.filter(q => !q.isTracked);

  return (
    <div className="w-80 pointer-events-auto">
      <div 
        className="
          relative bg-gradient-to-br from-slate-900/90 to-slate-800/90 
          border border-slate-700/50 rounded-2xl 
          shadow-2xl backdrop-blur-xl
          overflow-hidden
        "
        style={{
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(148, 163, 184, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.05)'
        }}
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 via-blue-500 to-purple-500" />
        
        <div 
          className="relative flex items-center justify-between px-5 py-4 border-b border-slate-700/50 cursor-pointer"
          onClick={onToggleCollapse}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-600/20 flex items-center justify-center border border-amber-500/30">
              <span className="text-xl">📜</span>
            </div>
            <div>
              <h3 className="font-bold text-slate-200">任务追踪</h3>
              <p className="text-xs text-slate-500">
                {trackedQuests.length}/{maxTracked} 个进行中
              </p>
            </div>
          </div>
          
          <button 
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700/50 transition-all"
          >
            <svg 
              className={`w-5 h-5 transition-transform ${collapsed ? '' : 'rotate-180'}`} 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>

        {!collapsed && (
          <div className="relative p-4 space-y-4 max-h-96 overflow-y-auto">
            {trackedQuests.length === 0 ? (
              <div className="text-center py-8">
                <div className="text-4xl mb-3 opacity-50">📋</div>
                <p className="text-slate-400 text-sm">没有追踪中的任务</p>
                <button
                  onClick={() => setShowAll(!showAll)}
                  className="mt-3 text-xs text-blue-400 hover:text-blue-300"
                >
                  {showAll ? '隐藏' : '查看所有任务'}
                </button>
              </div>
            ) : (
              <>
                {trackedQuests.map((quest, index) => (
                  <QuestCard
                    key={quest.id}
                    quest={quest}
                    index={index}
                    onClick={() => onQuestClick?.(quest.id)}
                    onToggleTrack={() => onToggleTrack?.(quest.id)}
                  />
                ))}

                <button
                  onClick={() => setShowAll(!showAll)}
                  className="w-full py-2 text-sm text-slate-400 hover:text-slate-300 hover:bg-slate-800/50 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  {showAll ? (
                    <>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                      </svg>
                      收起
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                      查看更多 ({otherQuests.length})
                    </>
                  )}
                </button>

                {showAll && otherQuests.length > 0 && (
                  <div className="space-y-3 pt-3 border-t border-slate-700/50">
                    <p className="text-xs text-slate-500 px-1">其他任务</p>
                    {otherQuests.map((quest) => (
                      <MiniQuestCard
                        key={quest.id}
                        quest={quest}
                        onClick={() => onQuestClick?.(quest.id)}
                        onToggleTrack={() => onToggleTrack?.(quest.id)}
                      />
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function QuestCard({ 
  quest, 
  index,
  onClick, 
  onToggleTrack 
}: { 
  quest: Quest; 
  index: number;
  onClick: () => void;
  onToggleTrack: () => void;
}) {
  const [expanded, setExpanded] = useState(true);
  const allCompleted = quest.objectives.every(o => o.completed);

  return (
    <div 
      className={`
        relative bg-slate-800/50 rounded-xl border overflow-hidden
        transition-all duration-300
        ${allCompleted 
          ? 'border-green-500/30 bg-green-500/5' 
          : 'border-slate-700/50 hover:border-slate-600/50'
        }
      `}
      style={{
        animationDelay: `${index * 0.1}s`
      }}
    >
      <div className={`
        absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${TYPE_COLORS[quest.type]}
      `} />

      <div className="relative pl-4 pr-3 py-3">
        <div className="flex items-start justify-between gap-3">
          <button 
            onClick={onClick}
            className="flex-1 text-left"
          >
            <div className="flex items-center gap-2 mb-1">
              <span className={`px-2 py-0.5 rounded-full text-xs font-bold bg-gradient-to-r ${TYPE_COLORS[quest.type]} text-white`}>
                {TYPE_ICONS[quest.type]} {TYPE_LABELS[quest.type]}
              </span>
              <span className="text-xs text-slate-500">Lv.{quest.level}</span>
              {allCompleted && (
                <span className="text-xs text-green-400 flex items-center gap-1">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                  已完成
                </span>
              )}
            </div>
            <h4 className={`font-semibold text-sm ${allCompleted ? 'text-green-300' : 'text-slate-200'}`}>
              {quest.nameCn}
            </h4>
          </button>

          <div className="flex flex-col items-end gap-1">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setExpanded(!expanded);
              }}
              className="p-1 rounded text-slate-500 hover:text-slate-300 hover:bg-slate-700/50 transition-colors"
            >
              <svg 
                className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleTrack();
              }}
              className="p-1 rounded text-amber-500 hover:text-amber-400 hover:bg-amber-500/10 transition-colors"
              title="取消追踪"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {expanded && (
          <div className="mt-3 space-y-2">
            {quest.objectives.map((obj) => (
              <div key={obj.id} className="flex items-center gap-3">
                <div className={`
                  w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0
                  ${obj.completed 
                    ? 'bg-green-500 text-white' 
                    : 'bg-slate-700 text-slate-400'
                  }
                `}>
                  {obj.completed ? (
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <span className="text-xs">{obj.current}</span>
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <p className={`text-xs ${obj.completed ? 'text-slate-500 line-through' : 'text-slate-300'}`}>
                    {obj.description}
                  </p>
                  <div className="mt-1">
                    <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className={`
                          h-full rounded-full transition-all duration-500
                          ${obj.completed ? 'bg-green-500' : 'bg-gradient-to-r from-blue-500 to-purple-500'}
                        `}
                        style={{ width: `${Math.min(100, (obj.current / obj.required) * 100)}%` }}
                      />
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {obj.current}/{obj.required}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            <div className="flex items-center gap-3 pt-2 border-t border-slate-700/50">
              <div className="flex items-center gap-1 text-xs text-amber-400">
                <span>✨</span>
                <span>{quest.rewards.exp} 经验</span>
              </div>
              <div className="flex items-center gap-1 text-xs text-yellow-400">
                <span>💰</span>
                <span>{quest.rewards.gold} 金币</span>
              </div>
              {quest.rewards.items && (
                <div className="flex items-center gap-1 text-xs text-purple-400">
                  <span>📦</span>
                  <span>{quest.rewards.items.length} 物品</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function MiniQuestCard({ 
  quest, 
  onClick: _onClick, 
  onToggleTrack 
}: { 
  quest: Quest;
  onClick: () => void;
  onToggleTrack: () => void;
}) {
  return (
    <div className="flex items-center gap-3 p-2 rounded-lg bg-slate-800/30 hover:bg-slate-800/50 transition-colors">
      <div className={`
        w-8 h-8 rounded-lg flex items-center justify-center
        bg-gradient-to-br ${TYPE_COLORS[quest.type]}
      `}>
        <span className="text-sm">{TYPE_ICONS[quest.type]}</span>
      </div>
      
      <div className="flex-1 min-w-0">
        <p className="text-xs text-slate-300 truncate">{quest.nameCn}</p>
        <p className="text-xs text-slate-500">{TYPE_LABELS[quest.type]} · Lv.{quest.level}</p>
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggleTrack();
        }}
        className="p-1.5 rounded text-slate-500 hover:text-amber-400 hover:bg-amber-500/10 transition-colors"
        title="追踪任务"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
        </svg>
      </button>
    </div>
  );
}
