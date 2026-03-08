import React from 'react';
import { WorldBoss } from '../gameStore';

interface WorldBossPanelProps {
  worldBosses?: WorldBoss[];
  onJoinBattle?: (bossId: string) => void;
}

function getElementColor(element: string): string {
  const colors: Record<string, string> = {
    fire: '#ff4400',
    ice: '#44aaff',
    thunder: '#ffcc00',
    water: '#0088ff',
    earth: '#886644',
    wind: '#44ff88',
    light: '#ffdd44',
    shadow: '#8844cc',
    physical: '#aaaaaa'
  };
  return colors[element] || '#ffffff';
}

export const DEFAULT_WORLD_BOSSES: WorldBoss[] = [
  {
    id: 'world_boss_1',
    name: 'Abyss Lord Karthus',
    nameCn: '深渊之主·卡尔萨斯',
    level: 80,
    hp: 1000000,
    maxHp: 1000000,
    attack: 200,
    defense: 100,
    element: 'shadow',
    position: { x: 0, y: 0, z: 0 },
    isAlive: true,
    respawnTime: 3600,
    nextSpawnTime: Date.now() + 3600000,
    participants: ['player1', 'player2'],
    loot: [
      { id: 'item1', name: 'Shadow Blade', nameCn: '暗影之刃', type: 'weapon', rarity: 'legendary', level: 80, stats: { attack: 100 }, description: '深渊之主的武器', icon: '⚔️', quantity: 1 },
      { id: 'item2', name: 'Abyss Armor', nameCn: '深渊铠甲', type: 'armor', rarity: 'legendary', level: 80, stats: { defense: 80, hp: 500 }, description: '深渊之主的铠甲', icon: '🛡️', quantity: 1 }
    ]
  },
  {
    id: 'world_boss_2',
    name: 'Ancient Star Spirit',
    nameCn: '远古星灵',
    level: 70,
    hp: 800000,
    maxHp: 800000,
    attack: 150,
    defense: 80,
    element: 'light',
    position: { x: 10, y: 0, z: 10 },
    isAlive: false,
    respawnTime: 7200,
    nextSpawnTime: Date.now() + 7200000,
    participants: [],
    loot: [
      { id: 'item3', name: 'Star Staff', nameCn: '星穹法杖', type: 'weapon', rarity: 'legendary', level: 70, stats: { attack: 60, mp: 100 }, description: '星灵之力凝聚', icon: '✨', quantity: 1 }
    ]
  }
];

export const WorldBossPanel: React.FC<WorldBossPanelProps> = ({
  worldBosses = DEFAULT_WORLD_BOSSES,
  onJoinBattle = (bossId: string) => console.log('Join battle:', bossId)
}) => {
  const formatTime = (timestamp: number): string => {
    const now = Date.now();
    const diff = timestamp - now;
    
    if (diff <= 0) return '已刷新';
    
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    return `${hours}h ${minutes}m ${seconds}s`;
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white">世界BOSS</h2>
        <div className="text-sm text-gray-400">
          击败BOSS获得丰厚奖励！
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1 overflow-y-auto">
        {worldBosses.map((boss) => {
          const hpPercent = (boss.hp / boss.maxHp) * 100;
          
          return (
            <div
              key={boss.id}
              className={`rounded-lg p-4 border-2 ${
                boss.isAlive
                  ? 'bg-gradient-to-br from-red-900/50 to-orange-900/30 border-red-600'
                  : 'bg-gray-800/50 border-gray-700 opacity-70'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    {boss.nameCn}
                    <span className="text-sm text-gray-400">Lv.{boss.level}</span>
                  </h3>
                  <div className="text-xs text-gray-400 mt-1">
                    属性: <span style={{ color: getElementColor(boss.element) }}>{boss.element}</span>
                  </div>
                </div>
                <div className="text-4xl">🐉</div>
              </div>

              {boss.isAlive ? (
                <>
                  <div className="mb-3">
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-red-400">HP</span>
                      <span className="text-gray-400">{boss.hp.toLocaleString()}/{boss.maxHp.toLocaleString()}</span>
                    </div>
                    <div className="h-4 bg-gray-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-red-600 to-orange-500 transition-all"
                        style={{ width: `${hpPercent}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-400 mb-3">
                    <span>攻击: {boss.attack}</span>
                    <span>防御: {boss.defense}</span>
                    <span>参战: {boss.participants.length}人</span>
                  </div>

                  <button
                    className="w-full py-2 bg-red-600 hover:bg-red-500 rounded-lg font-bold text-white"
                    onClick={() => onJoinBattle(boss.id)}
                  >
                    加入战斗
                  </button>
                </>
              ) : (
                <>
                  <div className="text-center py-6">
                    <div className="text-4xl mb-2">💀</div>
                    <div className="text-gray-400 mb-2">BOSS已被击杀</div>
                    <div className="text-yellow-400 font-bold">
                      下次刷新: {formatTime(boss.nextSpawnTime)}
                    </div>
                  </div>
                </>
              )}

              <div className="mt-3 pt-3 border-t border-gray-700">
                <div className="text-xs text-gray-400 mb-1">掉落预览:</div>
                <div className="flex flex-wrap gap-1">
                  {boss.loot.map((item, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2 py-1 bg-purple-900/30 text-purple-300 rounded"
                    >
                      {item.nameCn}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {worldBosses.length === 0 && (
        <div className="flex-1 flex items-center justify-center text-gray-500">
          暂无世界BOSS信息
        </div>
      )}
    </div>
  );
};
