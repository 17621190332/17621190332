import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface BossBattleProps {
  dungeonId: string;
  sessionId: number;
  bossData: any;
  playerData: any;
  onAction: (action: string, skillId?: string) => void;
  onExit: () => void;
}

const BossBattle: React.FC<BossBattleProps> = ({
  dungeonId,
  sessionId: _sessionId,
  bossData,
  playerData,
  onAction,
  onExit
}) => {
  const [bossHpPercent] = useState(100);
  const [playerHp] = useState(playerData.hp);
  const [battleLog] = useState<string[]>([]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [currentPhase] = useState(1);
  const [showVictory] = useState(false);
  const [showDefeat] = useState(false);
  const battleLogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (battleLogRef.current) {
      battleLogRef.current.scrollTop = battleLogRef.current.scrollHeight;
    }
  }, [battleLog]);

  const handleAction = (action: string, skillId?: string) => {
    if (isAnimating) return;
    setIsAnimating(true);
    onAction(action, skillId);
    setTimeout(() => setIsAnimating(false), 800);
  };

  const skills = [
    { id: 'fireball', name: '火球术', icon: '🔥', cooldown: 0 },
    { id: 'sword_strike', name: '剑斩', icon: '⚔️', cooldown: 0 },
    { id: 'thunder', name: '雷电术', icon: '⚡', cooldown: 0 },
    { id: 'heal', name: '治疗术', icon: '💚', cooldown: 0 }
  ];

  const getBossColor = () => {
    const colorMap: Record<string, string> = {
      'wanfu_cave': 'from-purple-900 to-purple-600',
      'flaming_mountain': 'from-red-900 to-orange-600',
      'qingyun_temple': 'from-green-900 to-emerald-600'
    };
    return colorMap[dungeonId] || 'from-gray-900 to-gray-600';
  };

  const getBossAura = () => {
    const auraMap: Record<string, string> = {
      'wanfu_cave': 'shadow-purple-500/50',
      'flaming_mountain': 'shadow-orange-500/50',
      'qingyun_temple': 'shadow-green-500/50'
    };
    return auraMap[dungeonId] || 'shadow-gray-500/50';
  };

  return (
    <div className={`min-h-screen bg-gradient-to-b ${getBossColor()} p-4 flex flex-col`}>
      {/* 顶部信息栏 */}
      <div className="flex justify-between items-center mb-4">
        <button
          onClick={onExit}
          className="bg-black/30 hover:bg-black/50 text-white px-4 py-2 rounded-lg transition-all"
        >
          ← 退出副本
        </button>
        <div className="text-white text-xl font-bold">
          阶段 {currentPhase}
        </div>
      </div>

      {/* 战斗场景 */}
      <div className="flex-1 flex flex-col items-center justify-center relative">
        {/* Boss */}
        <div className="relative mb-8">
          <motion.div
            animate={isAnimating ? { scale: [1, 1.1, 1], x: [0, -20, 20, 0] } : {}}
            transition={{ duration: 0.5 }}
            className={`w-48 h-48 rounded-full bg-gradient-to-br from-red-600 to-red-900 flex items-center justify-center text-8xl ${getBossAura()} shadow-2xl`}
          >
            {bossData?.model?.appearance?.features?.includes('venom_fangs') ? '🐍' :
             bossData?.model?.appearance?.features?.includes('giant_horns') ? '🐂' : '👴'}
          </motion.div>
          <div className="text-center mt-4">
            <h2 className="text-2xl font-bold text-white mb-2">{bossData?.model?.name || 'Boss'}</h2>
            <div className="w-64 mx-auto">
              <div className="bg-gray-800 rounded-full h-4 overflow-hidden">
                <motion.div
                  className="bg-gradient-to-r from-red-500 to-red-700 h-full"
                  initial={{ width: '100%' }}
                  animate={{ width: `${bossHpPercent}%` }}
                />
              </div>
              <p className="text-white text-sm mt-1">{Math.max(0, bossHpPercent).toFixed(0)}%</p>
            </div>
          </div>
        </div>

        {/* 玩家 */}
        <div className="relative">
          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-blue-800 flex items-center justify-center text-6xl shadow-xl">
            🧙
          </div>
          <div className="text-center mt-4">
            <h3 className="text-xl font-bold text-white">{playerData.name || '玩家'}</h3>
            <div className="w-48 mx-auto">
              <div className="bg-gray-800 rounded-full h-3 overflow-hidden">
                <motion.div
                  className="bg-gradient-to-r from-green-500 to-emerald-600 h-full"
                  animate={{ width: `${Math.max(0, (playerHp / playerData.maxHp) * 100)}%` }}
                />
              </div>
              <p className="text-white text-xs mt-1">{playerHp} / {playerData.maxHp}</p>
            </div>
          </div>
        </div>
      </div>

      {/* 战斗日志 */}
      <div className="bg-black/40 rounded-lg p-3 h-32 mb-4">
        <div ref={battleLogRef} className="h-full overflow-y-auto">
          {battleLog.map((log, idx) => (
            <p key={idx} className="text-gray-200 text-sm">{log}</p>
          ))}
        </div>
      </div>

      {/* 操作按钮 */}
      <div className="grid grid-cols-2 gap-3 mb-3">
        <button
          onClick={() => handleAction('attack')}
          disabled={isAnimating}
          className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 disabled:opacity-50 text-white py-4 rounded-xl font-bold text-lg transition-all shadow-lg"
        >
          ⚔️ 普通攻击
        </button>
        <button
          onClick={() => handleAction('defend')}
          disabled={isAnimating}
          className="bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 disabled:opacity-50 text-white py-4 rounded-xl font-bold text-lg transition-all shadow-lg"
        >
          🛡️ 防御
        </button>
      </div>

      {/* 技能栏 */}
      <div className="grid grid-cols-4 gap-2">
        {skills.map(skill => (
          <button
            key={skill.id}
            onClick={() => handleAction('skill', skill.id)}
            disabled={isAnimating || skill.cooldown > 0}
            className="bg-gradient-to-br from-purple-600 to-purple-900 hover:from-purple-700 hover:to-purple-950 disabled:opacity-50 text-white py-3 rounded-xl font-bold transition-all shadow-lg"
          >
            <div className="text-2xl">{skill.icon}</div>
            <div className="text-xs">{skill.name}</div>
          </button>
        ))}
      </div>

      {/* 胜利弹窗 */}
      <AnimatePresence>
        {showVictory && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          >
            <div className="bg-gradient-to-br from-yellow-600 to-orange-700 p-8 rounded-2xl text-center max-w-md">
              <div className="text-8xl mb-4">🏆</div>
              <h2 className="text-4xl font-bold text-white mb-4">胜利！</h2>
              <p className="text-yellow-100 text-lg mb-6">你成功击败了Boss！</p>
              <button
                onClick={onExit}
                className="bg-white text-orange-700 px-8 py-3 rounded-xl font-bold text-lg hover:bg-yellow-100 transition-all"
              >
                领取奖励
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 失败弹窗 */}
      <AnimatePresence>
        {showDefeat && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          >
            <div className="bg-gradient-to-br from-gray-700 to-gray-900 p-8 rounded-2xl text-center max-w-md">
              <div className="text-8xl mb-4">💀</div>
              <h2 className="text-4xl font-bold text-white mb-4">战败...</h2>
              <p className="text-gray-300 text-lg mb-6">你被Boss击败了</p>
              <div className="flex gap-4 justify-center">
                <button
                  onClick={onExit}
                  className="bg-gray-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-gray-500 transition-all"
                >
                  退出
                </button>
                <button
                  onClick={() => handleAction('attack')}
                  className="bg-gradient-to-r from-red-500 to-red-700 text-white px-6 py-3 rounded-xl font-bold hover:from-red-600 hover:to-red-800 transition-all"
                >
                  再战一次
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BossBattle;
