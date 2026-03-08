import React, { useState } from 'react';
import { Achievement } from '../gameStore';

interface AchievementPanelProps {
  achievements?: Achievement[];
}

export const DEFAULT_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first_kill',
    name: 'First Blood',
    nameCn: '首杀',
    description: '击杀第一个敌人',
    category: 'combat',
    points: 10,
    icon: '⚔️',
    condition: { type: 'kills', value: 1, current: 0 },
    unlocked: false,
    unlockedAt: null
  },
  {
    id: 'kills_100',
    name: 'Centurion',
    nameCn: '百夫长',
    description: '累计击杀100个敌人',
    category: 'combat',
    points: 50,
    icon: '💯',
    condition: { type: 'kills', value: 100, current: 0 },
    unlocked: false,
    unlockedAt: null
  },
  {
    id: 'kills_1000',
    name: 'Slayer',
    nameCn: '屠杀者',
    description: '累计击杀1000个敌人',
    category: 'combat',
    points: 200,
    icon: '💀',
    condition: { type: 'kills', value: 1000, current: 0 },
    unlocked: false,
    unlockedAt: null
  },
  {
    id: 'first_zone',
    name: 'Explorer',
    nameCn: '探索者',
    description: '探索第一个新区域',
    category: 'exploration',
    points: 15,
    icon: '🗺️',
    condition: { type: 'zones_explored', value: 1, current: 0 },
    unlocked: false,
    unlockedAt: null
  },
  {
    id: 'all_zones',
    name: 'World Traveler',
    nameCn: '世界旅行者',
    description: '探索所有区域',
    category: 'exploration',
    points: 500,
    icon: '🌍',
    condition: { type: 'zones_explored', value: 10, current: 0 },
    unlocked: false,
    unlockedAt: null
  },
  {
    id: 'first_quest',
    name: 'Quest Complete',
    nameCn: '任务完成',
    description: '完成第一个任务',
    category: 'quest',
    points: 10,
    icon: '📜',
    condition: { type: 'quests_completed', value: 1, current: 0 },
    unlocked: false,
    unlockedAt: null
  },
  {
    id: 'quests_50',
    name: 'Adventurer',
    nameCn: '冒险家',
    description: '完成50个任务',
    category: 'quest',
    points: 100,
    icon: '🏃',
    condition: { type: 'quests_completed', value: 50, current: 0 },
    unlocked: false,
    unlockedAt: null
  },
  {
    id: 'first_friend',
    name: 'Social Butterfly',
    nameCn: '社交蝴蝶',
    description: '添加第一个好友',
    category: 'social',
    points: 10,
    icon: '👤',
    condition: { type: 'friends', value: 1, current: 0 },
    unlocked: false,
    unlockedAt: null
  },
  {
    id: 'first_item',
    name: 'Collector',
    nameCn: '收藏家',
    description: '获得第一件稀有装备',
    category: 'collection',
    points: 25,
    icon: '🎁',
    condition: { type: 'rare_items', value: 1, current: 0 },
    unlocked: false,
    unlockedAt: null
  },
  {
    id: 'level_50',
    name: 'Master',
    nameCn: '大师',
    description: '达到50级',
    category: 'special',
    points: 500,
    icon: '👑',
    condition: { type: 'level', value: 50, current: 0 },
    unlocked: false,
    unlockedAt: null
  },
  {
    id: 'level_100',
    name: 'Legend',
    nameCn: '传奇',
    description: '达到100级',
    category: 'special',
    points: 1000,
    icon: '⭐',
    condition: { type: 'level', value: 100, current: 0 },
    unlocked: false,
    unlockedAt: null
  }
];

export const AchievementPanel: React.FC<AchievementPanelProps> = ({
  achievements = DEFAULT_ACHIEVEMENTS
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  const categories = [
    { id: 'all', label: '全部', icon: '🏆' },
    { id: 'combat', label: '战斗', icon: '⚔️' },
    { id: 'exploration', label: '探索', icon: '🗺️' },
    { id: 'quest', label: '任务', icon: '📜' },
    { id: 'social', label: '社交', icon: '👥' },
    { id: 'collection', label: '收集', icon: '🎁' },
    { id: 'special', label: '特殊', icon: '⭐' }
  ];

  const filteredAchievements = selectedCategory === 'all'
    ? achievements
    : achievements.filter(a => a.category === selectedCategory);

  const unlockedCount = achievements.filter(a => a.unlocked).length;
  const totalPoints = achievements
    .filter(a => a.unlocked)
    .reduce((sum, a) => sum + a.points, 0);

  const getCategoryIcon = (category: string) => {
    const cat = categories.find(c => c.id === category);
    return cat?.icon || '📋';
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white">成就系统</h2>
        <div className="flex items-center gap-4">
          <div className="text-sm text-gray-400">
            已解锁: <span className="text-yellow-400 font-bold">{unlockedCount}/{achievements.length}</span>
          </div>
          <div className="text-sm text-gray-400">
            成就点: <span className="text-purple-400 font-bold">{totalPoints}</span>
          </div>
        </div>
      </div>

      <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
        {categories.map(cat => (
          <button
            key={cat.id}
            className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${
              selectedCategory === cat.id
                ? 'bg-purple-600 text-white'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
            onClick={() => setSelectedCategory(cat.id)}
          >
            <span className="mr-2">{cat.icon}</span>
            {cat.label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredAchievements.map(achievement => (
            <div
              key={achievement.id}
              className={`rounded-lg p-4 border-2 transition-all ${
                achievement.unlocked
                  ? 'bg-yellow-900/30 border-yellow-600'
                  : 'bg-gray-800/50 border-gray-700 opacity-70'
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl ${
                    achievement.unlocked ? 'bg-yellow-600' : 'bg-gray-700'
                  }`}
                >
                  {achievement.unlocked ? achievement.icon : '🔒'}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className={`font-bold ${achievement.unlocked ? 'text-yellow-300' : 'text-gray-400'}`}>
                      {achievement.nameCn}
                    </h3>
                    <span className="text-purple-400 font-bold text-sm">
                      +{achievement.points} 点
                    </span>
                  </div>
                  <p className="text-sm text-gray-400 mt-1">{achievement.description}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs">{getCategoryIcon(achievement.category)}</span>
                    {achievement.condition.value > 0 && (
                      <div className="flex-1">
                        <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                          <span>进度</span>
                          <span>{achievement.condition.current}/{achievement.condition.value}</span>
                        </div>
                        <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                          <div
                            className={`h-full transition-all ${achievement.unlocked ? 'bg-yellow-500' : 'bg-gray-500'}`}
                            style={{
                              width: `${Math.min(100, (achievement.condition.current / achievement.condition.value) * 100)}%`
                            }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                  {achievement.unlocked && achievement.unlockedAt && (
                    <div className="text-xs text-gray-500 mt-2">
                      解锁于: {new Date(achievement.unlockedAt).toLocaleDateString('zh-CN')}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {filteredAchievements.length === 0 && (
          <div className="flex items-center justify-center h-32 text-gray-500">
            暂无该类别的成就
          </div>
        )}
      </div>
    </div>
  );
};
