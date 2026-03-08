import React, { useState } from 'react';
import { ArenaRank, ArenaSeason } from '../gameStore';

interface ArenaPanelProps {
  currentRating?: number;
  ranks?: ArenaRank[];
  seasons?: ArenaSeason[];
  currentSeason?: ArenaSeason | null;
  matchHistory?: any[];
  onMatch?: (type: string) => void;
}

const DEFAULT_RANKS: ArenaRank[] = [
  { id: 'bronze', name: 'Bronze', nameCn: '青铜', minRating: 0, maxRating: 1000, icon: '🥉', color: '#cd7f32' },
  { id: 'silver', name: 'Silver', nameCn: '白银', minRating: 1001, maxRating: 1500, icon: '🥈', color: '#c0c0c0' },
  { id: 'gold', name: 'Gold', nameCn: '黄金', minRating: 1501, maxRating: 2000, icon: '🥇', color: '#ffd700' },
  { id: 'platinum', name: 'Platinum', nameCn: '铂金', minRating: 2001, maxRating: 2500, icon: '💎', color: '#e5e4e2' },
  { id: 'diamond', name: 'Diamond', nameCn: '钻石', minRating: 2501, maxRating: 3000, icon: '💠', color: '#b9f2ff' },
  { id: 'master', name: 'Master', nameCn: '大师', minRating: 3001, maxRating: 99999, icon: '👑', color: '#ff69b4' }
];

const DEFAULT_SEASON: ArenaSeason = {
  id: 'season_1',
  name: 'Season 1',
  nameCn: '第一赛季',
  startDate: Date.now() - 86400000 * 30,
  endDate: Date.now() + 86400000 * 60,
  isActive: true
};

const DEFAULT_MATCH_HISTORY: any[] = [
  { result: 'victory', opponent: 'DarkKnight', rating_change: 25, timestamp: Date.now() - 3600000 },
  { result: 'defeat', opponent: 'LightMage', rating_change: -15, timestamp: Date.now() - 7200000 },
  { result: 'victory', opponent: 'ShadowHunter', rating_change: 20, timestamp: Date.now() - 10800000 }
];

export const ArenaPanel: React.FC<ArenaPanelProps> = ({
  currentRating = 1500,
  ranks = DEFAULT_RANKS,
  seasons: _seasons = [DEFAULT_SEASON],
  currentSeason = DEFAULT_SEASON,
  matchHistory = DEFAULT_MATCH_HISTORY,
  onMatch = (type: string) => console.log('Start match:', type)
}) => {
  const [selectedMode, setSelectedMode] = useState<string>('1v1');

  const getCurrentRank = (rating: number): ArenaRank => {
    for (let i = ranks.length - 1; i >= 0; i--) {
      if (rating >= ranks[i].minRating) {
        return ranks[i];
      }
    }
    return ranks[0];
  };

  const currentRank = getCurrentRank(currentRating);
  const nextRank = ranks.find(r => r.minRating > currentRating);
  const progressToNextRank = nextRank
    ? ((currentRating - currentRank.minRating) / (nextRank.minRating - currentRank.minRating)) * 100
    : 100;

  const modes = [
    { id: '1v1', label: '1v1 单挑', icon: '⚔️', description: '一对一公平对决' },
    { id: '3v3', label: '3v3 组队', icon: '👥', description: '三人小队竞技' },
    { id: '5v5', label: '5v5 团战', icon: '🏰', description: '五人大型团战' }
  ];

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white">竞技场</h2>
        {currentSeason && (
          <div className="text-sm text-gray-400">
            当前赛季: <span className="text-yellow-400 font-bold">{currentSeason.nameCn}</span>
          </div>
        )}
      </div>

      <div className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 rounded-lg p-6 mb-4 border border-purple-500/30">
        <div className="flex items-center gap-6">
          <div
            className="w-24 h-24 rounded-full flex flex-col items-center justify-center text-4xl"
            style={{ backgroundColor: currentRank.color + '40', border: `4px solid ${currentRank.color}` }}
          >
            {currentRank.icon}
            <div className="text-sm font-bold mt-1" style={{ color: currentRank.color }}>
              {currentRank.nameCn}
            </div>
          </div>
          <div className="flex-1">
            <div className="text-3xl font-bold text-white mb-2">
              {currentRating} <span className="text-sm text-gray-400 font-normal">积分</span>
            </div>
            {nextRank ? (
              <>
                <div className="text-sm text-gray-400 mb-2">
                  距离 <span style={{ color: nextRank.color }}>{nextRank.icon} {nextRank.nameCn}</span> 还需 {nextRank.minRating - currentRating} 积分
                </div>
                <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 to-blue-500"
                    style={{ width: `${progressToNextRank}%` }}
                  />
                </div>
              </>
            ) : (
              <div className="text-sm text-yellow-400">已达到最高段位！</div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        {modes.map(mode => (
          <div
            key={mode.id}
            className={`rounded-lg p-4 border-2 cursor-pointer transition-all ${
              selectedMode === mode.id
                ? 'bg-red-900/50 border-red-500'
                : 'bg-gray-800/50 border-gray-700 hover:border-gray-600'
            }`}
            onClick={() => setSelectedMode(mode.id)}
          >
            <div className="text-3xl mb-2">{mode.icon}</div>
            <h3 className="font-bold text-white">{mode.label}</h3>
            <p className="text-sm text-gray-400 mt-1">{mode.description}</p>
            <button
              className={`w-full mt-3 py-2 rounded-lg font-medium transition-all ${
                selectedMode === mode.id
                  ? 'bg-red-600 hover:bg-red-500 text-white'
                  : 'bg-gray-700 text-gray-400'
              }`}
              onClick={(e) => {
                e.stopPropagation();
                onMatch(mode.id);
              }}
            >
              开始匹配
            </button>
          </div>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto">
        <h3 className="text-lg font-bold text-white mb-3">对战记录</h3>
        {matchHistory.length > 0 ? (
          <div className="space-y-2">
            {matchHistory.map((match, idx) => (
              <div
                key={idx}
                className={`rounded-lg p-3 border ${
                  match.result === 'victory'
                    ? 'bg-green-900/30 border-green-600/50'
                    : 'bg-red-900/30 border-red-600/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className={`text-2xl font-bold ${
                      match.result === 'victory' ? 'text-green-400' : 'text-red-400'
                    }`}>
                      {match.result === 'victory' ? '🏆' : '💔'}
                    </span>
                    <div>
                      <div className="font-medium text-white">
                        {match.result === 'victory' ? '胜利' : '失败'}
                      </div>
                      <div className="text-xs text-gray-400">
                        vs {match.opponent}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`font-bold ${
                      match.rating_change > 0 ? 'text-green-400' : 'text-red-400'
                    }`}>
                      {match.rating_change > 0 ? '+' : ''}{match.rating_change}
                    </div>
                    <div className="text-xs text-gray-400">
                      {new Date(match.timestamp).toLocaleDateString('zh-CN')}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-500 py-8">
            暂无对战记录，开始你的第一场竞技吧！
          </div>
        )}
      </div>
    </div>
  );
};
