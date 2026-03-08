import { useState } from 'react';
import { ModernUIPanel } from './ModernUIPanel';

interface CharacterStats {
  level: number;
  exp: number;
  expToNext: number;
  hp: number;
  maxHp: number;
  mp: number;
  maxMp: number;
  
  baseStats: {
    strength: number;
    agility: number;
    intelligence: number;
    constitution: number;
    spirit: number;
    luck: number;
  };
  
  combatStats: {
    attack: number;
    defense: number;
    magicAttack: number;
    magicDefense: number;
    speed: number;
    critRate: number;
    critDamage: number;
    dodgeRate: number;
    hitRate: number;
  };
}

interface CharacterPanelProps {
  name: string;
  race: string;
  charClass: string;
  faction: string;
  title?: string;
  stats: CharacterStats;
  onClose?: () => void;
}

const RACE_NAMES: Record<string, string> = {
  human: '人类',
  elf: '精灵',
  dwarf: '矮人',
  orc: '兽人',
  undead: '亡灵',
  lightwing: '光翼',
  shadowblade: '暗影'
};

const CLASS_NAMES: Record<string, string> = {
  warrior: '战士',
  mage: '法师',
  ranger: '游侠',
  priest: '牧师',
  assassin: '刺客',
  warlock: '术士'
};

const FACTION_NAMES: Record<string, string> = {
  holy_light_alliance: '圣光联盟',
  shadow_cult: '暗影教派',
  iron_forge: '铁炉堡',
  star_tribe: '星落部落',
  neutral: '中立'
};

export function CharacterPanel({ 
  name, 
  race, 
  charClass, 
  faction, 
  title, 
  stats, 
  onClose 
}: CharacterPanelProps) {
  const [activeTab, setActiveTab] = useState<'basic' | 'combat' | 'talents'>('basic');

  const expPercent = (stats.exp / stats.expToNext) * 100;
  const hpPercent = (stats.hp / stats.maxHp) * 100;
  const mpPercent = (stats.mp / stats.maxMp) * 100;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <ModernUIPanel 
        title="角色信息" 
        onClose={onClose}
        className="w-full max-w-2xl"
      >
        <div className="space-y-6">
          <div className="flex items-center gap-4 pb-4 border-b border-slate-700">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-4xl">
              👤
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                {name}
                {title && <span className="text-sm text-amber-400 bg-amber-400/20 px-2 py-0.5 rounded">「{title}」</span>}
              </h2>
              <div className="flex items-center gap-3 mt-1 text-slate-400">
                <span className="px-2 py-0.5 bg-slate-700 rounded text-sm">{RACE_NAMES[race] || race}</span>
                <span className="px-2 py-0.5 bg-slate-700 rounded text-sm">{CLASS_NAMES[charClass] || charClass}</span>
                <span className="px-2 py-0.5 bg-slate-700 rounded text-sm">{FACTION_NAMES[faction] || faction}</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-amber-400">Lv.{stats.level}</div>
              <div className="text-sm text-slate-400">等级</div>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-300">经验值</span>
                <span className="text-slate-400">{stats.exp} / {stats.expToNext}</span>
              </div>
              <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-amber-500 to-yellow-400 transition-all duration-300"
                  style={{ width: `${expPercent}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-rose-400">❤️ 生命值</span>
                  <span className="text-slate-400">{stats.hp} / {stats.maxHp}</span>
                </div>
                <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-rose-600 to-rose-400 transition-all duration-300"
                    style={{ width: `${hpPercent}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-blue-400">💧 法力值</span>
                  <span className="text-slate-400">{stats.mp} / {stats.maxMp}</span>
                </div>
                <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-blue-600 to-blue-400 transition-all duration-300"
                    style={{ width: `${mpPercent}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-2 border-b border-slate-700 pb-1">
            {[
              { key: 'basic', label: '基础属性' },
              { key: 'combat', label: '战斗属性' },
              { key: 'talents', label: '天赋树' }
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as any)}
                className={`px-4 py-2 rounded-t-lg text-sm font-medium transition-colors ${
                  activeTab === tab.key
                    ? 'bg-slate-700 text-white'
                    : 'text-slate-400 hover:text-slate-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'basic' && (
            <div className="grid grid-cols-2 gap-4">
              <StatItem 
                icon="💪" 
                name="力量" 
                value={stats.baseStats.strength} 
                description="增加物理攻击和负重"
                color="text-red-400"
              />
              <StatItem 
                icon="⚡" 
                name="敏捷" 
                value={stats.baseStats.agility} 
                description="增加速度、闪避和暴击"
                color="text-green-400"
              />
              <StatItem 
                icon="🧠" 
                name="智力" 
                value={stats.baseStats.intelligence} 
                description="增加魔法攻击和魔法暴击"
                color="text-purple-400"
              />
              <StatItem 
                icon="🛡️" 
                name="体质" 
                value={stats.baseStats.constitution} 
                description="增加生命值和物理防御"
                color="text-amber-400"
              />
              <StatItem 
                icon="✨" 
                name="精神" 
                value={stats.baseStats.spirit} 
                description="增加法力值和魔法防御"
                color="text-cyan-400"
              />
              <StatItem 
                icon="🍀" 
                name="幸运" 
                value={stats.baseStats.luck} 
                description="增加掉宝率和暴击伤害"
                color="text-yellow-400"
              />
            </div>
          )}

          {activeTab === 'combat' && (
            <div className="grid grid-cols-2 gap-4">
              <CombatStatItem 
                icon="⚔️" 
                name="攻击力" 
                value={stats.combatStats.attack}
                color="text-red-400"
              />
              <CombatStatItem 
                icon="🛡️" 
                name="防御力" 
                value={stats.combatStats.defense}
                color="text-green-400"
              />
              <CombatStatItem 
                icon="🔮" 
                name="魔法攻击" 
                value={stats.combatStats.magicAttack}
                color="text-purple-400"
              />
              <CombatStatItem 
                icon="✨" 
                name="魔法防御" 
                value={stats.combatStats.magicDefense}
                color="text-indigo-400"
              />
              <CombatStatItem 
                icon="💨" 
                name="速度" 
                value={stats.combatStats.speed}
                color="text-cyan-400"
              />
              <CombatStatItem 
                icon="💥" 
                name="暴击率" 
                value={`${(stats.combatStats.critRate * 100).toFixed(1)}%`}
                color="text-amber-400"
              />
              <CombatStatItem 
                icon="⚡" 
                name="暴击伤害" 
                value={`${(stats.combatStats.critDamage * 100).toFixed(0)}%`}
                color="text-orange-400"
              />
              <CombatStatItem 
                icon="👻" 
                name="闪避率" 
                value={`${(stats.combatStats.dodgeRate * 100).toFixed(1)}%`}
                color="text-blue-400"
              />
              <CombatStatItem 
                icon="🎯" 
                name="命中率" 
                value={`${(stats.combatStats.hitRate * 100).toFixed(1)}%`}
                color="text-emerald-400"
              />
            </div>
          )}

          {activeTab === 'talents' && (
            <div className="text-center py-8">
              <div className="text-6xl mb-4">🌲</div>
              <p className="text-slate-400">天赋树开发中...</p>
            </div>
          )}
        </div>
      </ModernUIPanel>
    </div>
  );
}

function StatItem({ 
  icon, 
  name, 
  value, 
  description, 
  color 
}: { 
  icon: string; 
  name: string; 
  value: number; 
  description: string;
  color: string;
}) {
  return (
    <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
      <div className="flex items-center justify-between mb-2">
        <span className={`text-2xl ${color}`}>{icon}</span>
        <span className={`text-2xl font-bold ${color}`}>{value}</span>
      </div>
      <div className="text-sm font-medium text-slate-200">{name}</div>
      <div className="text-xs text-slate-500 mt-1">{description}</div>
    </div>
  );
}

function CombatStatItem({ 
  icon, 
  name, 
  value, 
  color 
}: { 
  icon: string; 
  name: string; 
  value: string | number;
  color: string;
}) {
  return (
    <div className="flex items-center justify-between bg-slate-800/30 rounded-lg px-4 py-3">
      <div className="flex items-center gap-3">
        <span className={`text-xl ${color}`}>{icon}</span>
        <span className="text-slate-300">{name}</span>
      </div>
      <span className={`text-lg font-bold ${color}`}>{value}</span>
    </div>
  );
}
