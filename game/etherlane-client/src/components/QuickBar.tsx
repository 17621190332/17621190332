import { useState } from 'react';

interface Skill {
  id: string;
  name: string;
  nameCn: string;
  description: string;
  icon: string;
  damage: number;
  manaCost: number;
  cooldown: number;
  currentCooldown: number;
  element: 'fire' | 'water' | 'wind' | 'earth' | 'light' | 'shadow' | 'physical';
  keybind: string;
  range: number;
  type: 'normal' | 'heal' | 'buff' | 'aoe';
}

interface QuickBarProps {
  skills: Skill[];
  items?: { id: string; icon: string; name: string; quantity: number }[];
  onUseSkill?: (index: number) => void;
  onUseItem?: (itemId: string) => void;
}

const ELEMENT_COLORS: Record<string, string> = {
  fire: 'from-orange-500 to-red-600',
  water: 'from-blue-400 to-cyan-500',
  wind: 'from-green-400 to-emerald-500',
  earth: 'from-amber-600 to-yellow-700',
  light: 'from-yellow-300 to-amber-400',
  shadow: 'from-purple-500 to-pink-600',
  physical: 'from-slate-400 to-gray-600',
};

const ELEMENT_GLOWS: Record<string, string> = {
  fire: 'shadow-orange-500/40',
  water: 'shadow-blue-500/40',
  wind: 'shadow-green-500/40',
  earth: 'shadow-amber-500/40',
  light: 'shadow-yellow-500/40',
  shadow: 'shadow-purple-500/40',
  physical: 'shadow-slate-500/40',
};

const demoSkills: Skill[] = [
  { id: 's1', name: 'Sword Strike', nameCn: '剑击', description: '基础攻击', icon: '⚔️', damage: 15, manaCost: 5, cooldown: 1, currentCooldown: 0, element: 'physical', keybind: '1', range: 5, type: 'normal' },
  { id: 's2', name: 'Fireball', nameCn: '火球术', description: '发射火球', icon: '🔥', damage: 35, manaCost: 15, cooldown: 3, currentCooldown: 0, element: 'fire', keybind: '2', range: 15, type: 'normal' },
  { id: 's3', name: 'Heal', nameCn: '治愈术', description: '恢复生命', icon: '💚', damage: 0, manaCost: 20, cooldown: 5, currentCooldown: 0, element: 'light', keybind: '3', range: 0, type: 'heal' },
  { id: 's4', name: 'Lightning', nameCn: '闪电', description: '召唤闪电', icon: '⚡', damage: 45, manaCost: 25, cooldown: 6, currentCooldown: 2, element: 'wind', keybind: '4', range: 20, type: 'aoe' },
  { id: 's5', name: 'Shield', nameCn: '护盾', description: '获得护盾', icon: '🛡️', damage: 0, manaCost: 18, cooldown: 8, currentCooldown: 0, element: 'earth', keybind: '5', range: 0, type: 'buff' },
  { id: 's6', name: 'Shadow Step', nameCn: '暗影步', description: '传送', icon: '👻', damage: 0, manaCost: 30, cooldown: 10, currentCooldown: 0, element: 'shadow', keybind: '6', range: 10, type: 'normal' },
];

const demoItems = [
  { id: 'i1', icon: '💊', name: '治疗药水', quantity: 10 },
  { id: 'i2', icon: '🧪', name: '法力药水', quantity: 5 },
];

export function QuickBar({ 
  skills = demoSkills, 
  items = demoItems, 
  onUseSkill, 
  onUseItem 
}: QuickBarProps) {
  return (
    <div className="pointer-events-auto">
      <div className="
        relative bg-gradient-to-t from-slate-900/95 to-slate-800/90
        border-t border-x border-slate-700/50 rounded-t-2xl
        shadow-2xl backdrop-blur-xl
        px-6 py-4
      ">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-500/50 to-transparent" />
        
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 pr-4 border-r border-slate-700/50">
            {items.map((item, index) => (
              <QuickItem
                key={item.id}
                item={item}
                index={index}
                onClick={() => onUseItem?.(item.id)}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            {skills.map((skill, index) => (
              <QuickSkill
                key={skill.id}
                skill={skill}
                index={index}
                onClick={() => onUseSkill?.(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function QuickSkill({ skill, index: _index, onClick }: { skill: Skill; index: number; onClick: () => void }) {
  const onCooldown = skill.currentCooldown > 0;
  const cooldownPercent = onCooldown ? (skill.currentCooldown / skill.cooldown) * 100 : 0;

  return (
    <button
      onClick={onClick}
      disabled={onCooldown}
      className={`
        relative group
        w-14 h-14 rounded-xl
        flex flex-col items-center justify-center
        transition-all duration-200
        ${onCooldown 
          ? 'opacity-60 cursor-not-allowed' 
          : 'hover:scale-110 hover:-translate-y-1 active:scale-95'
        }
      `}
    >
      <div 
        className={`
          absolute inset-0 rounded-xl p-0.5
          bg-gradient-to-br ${ELEMENT_COLORS[skill.element]}
          shadow-lg shadow-${ELEMENT_GLOWS[skill.element]}
        `}
      >
        <div className="
          w-full h-full rounded-lg
          bg-slate-900/90
          flex flex-col items-center justify-center
          overflow-hidden
        ">
          <span className="text-2xl">{skill.icon}</span>
          
          {onCooldown && (
            <div className="absolute inset-0 bg-black/70 flex items-center justify-center">
              <span className="text-white font-bold text-lg">
                {Math.ceil(skill.currentCooldown)}
              </span>
            </div>
          )}

          {!onCooldown && (
            <div 
              className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900/80 to-transparent"
              style={{ height: `${cooldownPercent}%` }}
            />
          )}
        </div>
      </div>

      <div className="
        absolute -top-1 -right-1
        w-6 h-6 rounded-full
        bg-slate-800 border border-slate-600
        flex items-center justify-center
      ">
        <span className="text-xs font-bold text-slate-300">{skill.keybind}</span>
      </div>

      <div className="
        absolute -bottom-8 left-1/2 -translate-x-1/2
        opacity-0 group-hover:opacity-100
        transition-opacity pointer-events-none
        z-50
      ">
        <div className="
          bg-slate-900 border border-slate-700 rounded-lg
          px-3 py-2 whitespace-nowrap
        ">
          <p className="text-sm font-semibold" style={{ 
            color: skill.element === 'fire' ? '#fb923c' :
                   skill.element === 'water' ? '#60a5fa' :
                   skill.element === 'wind' ? '#4ade80' :
                   skill.element === 'earth' ? '#fbbf24' :
                   skill.element === 'light' ? '#fde047' :
                   skill.element === 'shadow' ? '#c084fc' : '#9ca3af'
          }}>
            {skill.nameCn}
          </p>
          <p className="text-xs text-slate-400">{skill.description}</p>
          <div className="flex items-center gap-2 mt-1 text-xs">
            <span className="text-blue-400">💧 {skill.manaCost}</span>
            <span className="text-slate-500">⏱️ {skill.cooldown}s</span>
          </div>
        </div>
      </div>
    </button>
  );
}

function QuickItem({ item, index: _index, onClick }: { item: any; index: number; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="
        relative group
        w-12 h-12 rounded-xl
        flex flex-col items-center justify-center
        transition-all duration-200
        hover:scale-110 hover:-translate-y-1 active:scale-95
      "
    >
      <div className="
        absolute inset-0 rounded-xl p-0.5
        bg-gradient-to-br from-slate-500 to-slate-700
        shadow-lg shadow-slate-500/30
      ">
        <div className="
          w-full h-full rounded-lg
          bg-slate-900/90
          flex flex-col items-center justify-center
        ">
          <span className="text-xl">{item.icon}</span>
        </div>
      </div>

      <div className="
        absolute -bottom-0.5 -right-0.5
        px-1.5 py-0.5 rounded
        bg-slate-800 border border-slate-600
      ">
        <span className="text-xs font-bold text-slate-300">{item.quantity}</span>
      </div>

      <div className="
        absolute -bottom-8 left-1/2 -translate-x-1/2
        opacity-0 group-hover:opacity-100
        transition-opacity pointer-events-none
        z-50
      ">
        <div className="
          bg-slate-900 border border-slate-700 rounded-lg
          px-3 py-2 whitespace-nowrap
        ">
          <p className="text-sm font-semibold text-slate-200">{item.name}</p>
        </div>
      </div>
    </button>
  );
}

export function SkillWheel({ skills = demoSkills, onUseSkill }: { skills?: Skill[]; onUseSkill?: (id: string) => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const wheelRadius = 80;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const x = e.clientX - rect.left - centerX;
    const y = e.clientY - rect.top - centerY;
    
    const angle = Math.atan2(y, x);
    const normalizedAngle = angle < 0 ? angle + 2 * Math.PI : angle;
    const segmentAngle = (2 * Math.PI) / skills.length;
    const index = Math.floor((normalizedAngle + segmentAngle / 2) / segmentAngle) % skills.length;
    
    setSelectedIndex(index);
  };

  const handleClick = () => {
    if (selectedIndex !== null) {
      onUseSkill?.(skills[selectedIndex].id);
      setIsOpen(false);
      setSelectedIndex(null);
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="
          w-16 h-16 rounded-full
          bg-gradient-to-br from-purple-600 to-blue-600
          shadow-lg shadow-purple-500/40
          flex items-center justify-center
          text-2xl text-white
          hover:scale-110 transition-transform
          pointer-events-auto
        "
      >
        🎯
      </button>
    );
  }

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
      onMouseUp={handleClick}
      onMouseLeave={() => {
        setIsOpen(false);
        setSelectedIndex(null);
      }}
    >
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" />
      
      <div 
        className="relative pointer-events-auto"
        style={{ width: wheelRadius * 2 + 40, height: wheelRadius * 2 + 40 }}
        onMouseMove={handleMouseMove}
      >
        {skills.map((skill, index) => {
          const angle = (index / skills.length) * 2 * Math.PI - Math.PI / 2;
          const x = Math.cos(angle) * wheelRadius;
          const y = Math.sin(angle) * wheelRadius;
          const isSelected = selectedIndex === index;
          
          return (
            <div
              key={skill.id}
              className={`
                absolute w-14 h-14 rounded-xl
                flex items-center justify-center
                transition-all duration-150
                ${isSelected ? 'scale-125 z-10' : 'opacity-80'}
              `}
              style={{
                left: '50%',
                top: '50%',
                transform: `translate(-50%, -50%) translate(${x}px, ${y}px)`,
              }}
            >
              <div 
                className={`
                  w-full h-full rounded-xl p-0.5
                  bg-gradient-to-br ${ELEMENT_COLORS[skill.element]}
                  ${isSelected ? 'shadow-xl shadow-' + ELEMENT_GLOWS[skill.element] : ''}
                `}
              >
                <div className="
                  w-full h-full rounded-lg
                  bg-slate-900/95
                  flex items-center justify-center
                ">
                  <span className="text-2xl">{skill.icon}</span>
                </div>
              </div>
            </div>
          );
        })}

        <div className="
          absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
          w-16 h-16 rounded-full
          bg-gradient-to-br from-slate-800 to-slate-900
          border-2 border-slate-600
          flex items-center justify-center
          text-xl text-white
        ">
          {selectedIndex !== null ? skills[selectedIndex].icon : '✋'}
        </div>

        {selectedIndex !== null && (
          <div className="
            absolute -bottom-20 left-1/2 -translate-x-1/2
            bg-slate-900 border border-slate-700 rounded-lg
            px-4 py-2 text-center whitespace-nowrap
          ">
            <p className="text-sm font-semibold" style={{ 
              color: skills[selectedIndex].element === 'fire' ? '#fb923c' :
                     skills[selectedIndex].element === 'water' ? '#60a5fa' :
                     skills[selectedIndex].element === 'wind' ? '#4ade80' :
                     skills[selectedIndex].element === 'earth' ? '#fbbf24' :
                     skills[selectedIndex].element === 'light' ? '#fde047' :
                     skills[selectedIndex].element === 'shadow' ? '#c084fc' : '#9ca3af'
            }}>
              {skills[selectedIndex].nameCn}
            </p>
            <p className="text-xs text-slate-400">释放来使用技能</p>
          </div>
        )}
      </div>
    </div>
  );
}
