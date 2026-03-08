import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface Dungeon {
  id: string;
  name: string;
  name_en?: string;
  type: string;
  theme: string;
  description: string;
}

interface DungeonSelectProps {
  dungeons: Dungeon[];
  onSelect: (dungeonId: string) => void;
  onBack: () => void;
}

const DungeonSelect: React.FC<DungeonSelectProps> = ({ dungeons, onSelect, onBack }) => {
  const [selectedDungeon, setSelectedDungeon] = useState<string | null>(null);

  const getDungeonIcon = (theme: string) => {
    const icons: Record<string, string> = {
      'dark': '🦇',
      'holy': '🏛️',
      'fire': '🔥',
      'shadow': '👻'
    };
    return icons[theme] || '🏰';
  };

  const getDungeonColor = (theme: string) => {
    const colors: Record<string, string> = {
      'dark': 'from-purple-900 to-indigo-900',
      'holy': 'from-green-900 to-emerald-900',
      'fire': 'from-red-900 to-orange-900',
      'shadow': 'from-gray-900 to-slate-900'
    };
    return colors[theme] || 'from-gray-800 to-gray-900';
  };

  const getThemeText = (theme: string) => {
    const themes: Record<string, string> = {
      'dark': '暗黑',
      'holy': '神圣',
      'fire': '火焰',
      'shadow': '暗影'
    };
    return themes[theme] || theme;
  };

  const getTypeText = (type: string) => {
    const types: Record<string, string> = {
      'cave': '洞穴',
      'temple': '神殿',
      'volcanic': '火山',
      'underworld': '冥界'
    };
    return types[type] || type;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 p-4">
      {/* 顶部栏 */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBack}
          className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg transition-all"
        >
          ← 返回
        </button>
        <h1 className="text-2xl font-bold text-white">副本选择</h1>
        <div className="w-20"></div>
      </div>

      {/* 副本列表 */}
      <div className="grid gap-4">
        {dungeons.map((dungeon, index) => (
          <motion.div
            key={dungeon.id}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            onClick={() => setSelectedDungeon(dungeon.id)}
            className={`bg-gradient-to-r ${getDungeonColor(dungeon.theme)} p-4 rounded-xl cursor-pointer border-2 ${
              selectedDungeon === dungeon.id ? 'border-yellow-400' : 'border-transparent'
            } transition-all`}
          >
            <div className="flex items-center gap-4">
              <div className="text-5xl">{getDungeonIcon(dungeon.theme)}</div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="text-xl font-bold text-white">{dungeon.name}</h3>
                  <span className="bg-white/20 text-white text-xs px-2 py-1 rounded-full">
                    {getTypeText(dungeon.type)}
                  </span>
                  <span className="bg-white/20 text-white text-xs px-2 py-1 rounded-full">
                    {getThemeText(dungeon.theme)}
                  </span>
                </div>
                <p className="text-gray-300 text-sm">{dungeon.description}</p>
              </div>
              {selectedDungeon === dungeon.id && (
                <div className="text-3xl">✅</div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* 开始按钮 */}
      {selectedDungeon && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-6 left-4 right-4"
        >
          <button
            onClick={() => onSelect(selectedDungeon)}
            className="w-full bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 text-white py-4 rounded-xl font-bold text-xl shadow-lg transition-all"
          >
            🗡️ 开始挑战
          </button>
        </motion.div>
      )}
    </div>
  );
};

export default DungeonSelect;
