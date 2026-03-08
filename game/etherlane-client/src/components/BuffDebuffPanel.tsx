import React from 'react';
import { Buff } from '../gameStore';

interface BuffDebuffPanelProps {
  buffs: Buff[];
}

export const BuffDebuffPanel: React.FC<BuffDebuffPanelProps> = ({ buffs }) => {
  const activeBuffs = buffs.filter(b => b.type === 'buff' && b.remainingTime > 0);
  const activeDebuffs = buffs.filter(b => b.type === 'debuff' && b.remainingTime > 0);

  if (activeBuffs.length === 0 && activeDebuffs.length === 0) {
    return null;
  }

  const formatTime = (seconds: number): string => {
    if (seconds < 60) {
      return `${Math.ceil(seconds)}s`;
    }
    const minutes = Math.floor(seconds / 60);
    const secs = Math.ceil(seconds % 60);
    return `${minutes}m ${secs}s`;
  };

  return (
    <div className="flex flex-col gap-2">
      {activeBuffs.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {activeBuffs.map(buff => (
            <div
              key={buff.id}
              className="relative group"
            >
              <div
                className="w-12 h-12 rounded-lg bg-green-900/50 border-2 border-green-500 flex items-center justify-center text-2xl"
                title={`${buff.nameCn}\n${buff.description || ''}`}
              >
                {buff.icon}
              </div>
              {buff.stackable && buff.stacks > 1 && (
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-yellow-600 rounded-full flex items-center justify-center text-xs font-bold text-white">
                  {buff.stacks}
                </div>
              )}
              <div className="absolute -bottom-1 left-0 right-0 h-1 bg-gray-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-500 transition-all duration-1000"
                  style={{ width: `${(buff.remainingTime / buff.duration) * 100}%` }}
                />
              </div>
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                <div className="bg-gray-900 border border-gray-700 rounded-lg p-3 whitespace-nowrap min-w-48">
                  <div className="font-bold text-green-400">{buff.nameCn}</div>
                  <div className="text-xs text-gray-400 mt-1">
                    剩余时间: {formatTime(buff.remainingTime)}
                  </div>
                  {Object.entries(buff.effect).map(([stat, value]) => (
                    value && (
                      <div key={stat} className="text-xs text-green-300 mt-1">
                        +{value} {stat}
                      </div>
                    )
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeDebuffs.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {activeDebuffs.map(debuff => (
            <div
              key={debuff.id}
              className="relative group"
            >
              <div
                className="w-12 h-12 rounded-lg bg-red-900/50 border-2 border-red-500 flex items-center justify-center text-2xl"
                title={`${debuff.nameCn}\n${debuff.description || ''}`}
              >
                {debuff.icon}
              </div>
              {debuff.stackable && debuff.stacks > 1 && (
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-600 rounded-full flex items-center justify-center text-xs font-bold text-white">
                  {debuff.stacks}
                </div>
              )}
              <div className="absolute -bottom-1 left-0 right-0 h-1 bg-gray-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-red-500 transition-all duration-1000"
                  style={{ width: `${(debuff.remainingTime / debuff.duration) * 100}%` }}
                />
              </div>
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                <div className="bg-gray-900 border border-gray-700 rounded-lg p-3 whitespace-nowrap min-w-48">
                  <div className="font-bold text-red-400">{debuff.nameCn}</div>
                  <div className="text-xs text-gray-400 mt-1">
                    剩余时间: {formatTime(debuff.remainingTime)}
                  </div>
                  {Object.entries(debuff.effect).map(([stat, value]) => (
                    value && (
                      <div key={stat} className="text-xs text-red-300 mt-1">
                        -{value} {stat}
                      </div>
                    )
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export const DEFAULT_BUFFS: Buff[] = [
  {
    id: 'buff_attack_up',
    name: 'Attack Up',
    nameCn: '攻击提升',
    icon: '⚔️',
    type: 'buff',
    description: '提升攻击力',
    duration: 30,
    remainingTime: 30,
    effect: { attack: 10 },
    stackable: false,
    stacks: 1
  },
  {
    id: 'buff_defense_up',
    name: 'Defense Up',
    nameCn: '防御提升',
    icon: '🛡️',
    type: 'buff',
    description: '提升防御力',
    duration: 30,
    remainingTime: 30,
    effect: { defense: 10 },
    stackable: false,
    stacks: 1
  },
  {
    id: 'buff_speed_up',
    name: 'Speed Up',
    nameCn: '速度提升',
    icon: '💨',
    type: 'buff',
    description: '提升移动速度',
    duration: 20,
    remainingTime: 20,
    effect: { speed: 20 },
    stackable: false,
    stacks: 1
  },
  {
    id: 'buff_poison',
    name: 'Poison',
    nameCn: '中毒',
    icon: '☠️',
    type: 'debuff',
    description: '持续受到伤害',
    duration: 10,
    remainingTime: 10,
    effect: {},
    stackable: true,
    stacks: 1
  },
  {
    id: 'buff_slow',
    name: 'Slow',
    nameCn: '减速',
    icon: '🐌',
    type: 'debuff',
    description: '降低移动速度',
    duration: 8,
    remainingTime: 8,
    effect: { speed: 30 },
    stackable: false,
    stacks: 1
  }
];
