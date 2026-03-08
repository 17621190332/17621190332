import { useEffect, useRef, useState } from 'react';

export interface AutoBattleConfig {
  enabled: boolean;
  isAfkMode: boolean;
  useSkills: boolean;
  usePotions: boolean;
  autoLoot: boolean;
  targetPriority: 'nearest' | 'lowest_hp' | 'highest_level';
  healThreshold: number;
  restTime: number;
}

export const DEFAULT_AUTO_BATTLE_CONFIG: AutoBattleConfig = {
  enabled: false,
  isAfkMode: false,
  useSkills: true,
  usePotions: true,
  autoLoot: true,
  targetPriority: 'nearest',
  healThreshold: 0.3,
  restTime: 5
};

export class AutoBattleManager {
  private config: AutoBattleConfig;
  private isRunning: boolean = false;
  private battleLoopRef: ReturnType<typeof setInterval> | null = null;
  private onBattleAction: (action: string, data?: any) => void;
  private getPlayerState: () => any;

  constructor(
    config: AutoBattleConfig,
    onBattleAction: (action: string, data?: any) => void,
    getPlayerState: () => any
  ) {
    this.config = config;
    this.onBattleAction = onBattleAction;
    this.getPlayerState = getPlayerState;
  }

  updateConfig(newConfig: Partial<AutoBattleConfig>) {
    this.config = { ...this.config, ...newConfig };
  }

  start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.battleLoop();
  }

  stop() {
    this.isRunning = false;
    if (this.battleLoopRef) {
      clearInterval(this.battleLoopRef);
      this.battleLoopRef = null;
    }
  }

  private battleLoop() {
    const interval = this.config.isAfkMode ? 5000 : 2000;
    
    this.battleLoopRef = setInterval(() => {
      if (!this.isRunning) return;
      
      const playerState = this.getPlayerState();
      
      if (!playerState || playerState.hp <= 0) {
        this.stop();
        return;
      }

      const hpPercent = playerState.hp / playerState.max_hp;
      
      if (hpPercent <= this.config.healThreshold && this.config.usePotions) {
        this.onBattleAction('use_potion');
        return;
      }

      this.onBattleAction('battle', { priority: this.config.targetPriority });
      
      if (this.config.autoLoot) {
        setTimeout(() => this.onBattleAction('loot'), 500);
      }
    }, interval);
  }
}

export function useAutoBattle(
  onBattleAction: (action: string, data?: any) => void,
  getPlayerState: () => any
) {
  const [config, setConfig] = useState<AutoBattleConfig>(DEFAULT_AUTO_BATTLE_CONFIG);
  const [isActive, setIsActive] = useState(false);
  const managerRef = useRef<AutoBattleManager | null>(null);

  useEffect(() => {
    managerRef.current = new AutoBattleManager(config, onBattleAction, getPlayerState);
    return () => managerRef.current?.stop();
  }, []);

  useEffect(() => {
    if (managerRef.current) {
      managerRef.current.updateConfig(config);
    }
  }, [config]);

  const start = () => {
    setIsActive(true);
    managerRef.current?.start();
  };

  const stop = () => {
    setIsActive(false);
    managerRef.current?.stop();
  };

  const updateConfig = (newConfig: Partial<AutoBattleConfig>) => {
    setConfig(prev => ({ ...prev, ...newConfig }));
  };

  return {
    config,
    isActive,
    start,
    stop,
    updateConfig
  };
}

export function AutoBattlePanel() {
  const [config, setConfig] = useState<AutoBattleConfig>(DEFAULT_AUTO_BATTLE_CONFIG);
  const [isActive, setIsActive] = useState(false);

  const onUpdateConfig = (newConfig: Partial<AutoBattleConfig>) => {
    setConfig(prev => ({ ...prev, ...newConfig }));
  };

  const onStart = () => setIsActive(true);
  const onStop = () => setIsActive(false);

  return (
    <div className="bg-gray-800/90 rounded-lg p-4 border border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-white">自动战斗</h3>
        <div className="flex items-center gap-3">
          {isActive && (
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
              <span className="text-green-400 text-sm">运行中</span>
            </div>
          )}
          <button
            className={`px-4 py-2 rounded-lg font-bold transition-all ${
              isActive
                ? 'bg-red-600 hover:bg-red-500 text-white'
                : 'bg-green-600 hover:bg-green-500 text-white'
            }`}
            onClick={isActive ? onStop : onStart}
          >
            {isActive ? '停止' : '开始'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="autoSkills"
              checked={config.useSkills}
              onChange={(e) => onUpdateConfig({ useSkills: e.target.checked })}
            />
            <label htmlFor="autoSkills" className="text-sm text-gray-300">
              自动使用技能
            </label>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="autoPotions"
              checked={config.usePotions}
              onChange={(e) => onUpdateConfig({ usePotions: e.target.checked })}
            />
            <label htmlFor="autoPotions" className="text-sm text-gray-300">
              自动使用药水
            </label>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="autoLoot"
              checked={config.autoLoot}
              onChange={(e) => onUpdateConfig({ autoLoot: e.target.checked })}
            />
            <label htmlFor="autoLoot" className="text-sm text-gray-300">
              自动拾取
            </label>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="afkMode"
              checked={config.isAfkMode}
              onChange={(e) => onUpdateConfig({ isAfkMode: e.target.checked })}
            />
            <label htmlFor="afkMode" className="text-sm text-gray-300">
              挂机模式（慢速）
            </label>
          </div>
        </div>

        <div className="space-y-3">
          <div>
            <label className="text-sm text-gray-400 block mb-1">
              治疗阈值: {Math.round(config.healThreshold * 100)}%
            </label>
            <input
              type="range"
              min="0.1"
              max="0.9"
              step="0.1"
              value={config.healThreshold}
              onChange={(e) => onUpdateConfig({ healThreshold: parseFloat(e.target.value) })}
              className="w-full"
            />
          </div>

          <div>
            <label className="text-sm text-gray-400 block mb-1">
              目标优先级
            </label>
            <select
              value={config.targetPriority}
              onChange={(e) => onUpdateConfig({ targetPriority: e.target.value as any })}
              className="w-full bg-gray-700 text-white rounded px-3 py-2 text-sm"
            >
              <option value="nearest">最近目标</option>
              <option value="lowest_hp">血量最低</option>
              <option value="highest_level">等级最高</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
