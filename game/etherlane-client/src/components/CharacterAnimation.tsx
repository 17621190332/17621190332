import { useState, useEffect, useRef } from 'react';

export type CharacterState = 'idle' | 'walking' | 'running' | 'attacking' | 'casting' | 'hurt' | 'death' | 'victory' | 'level_up';
export type CharacterDirection = 'up' | 'down' | 'left' | 'right';

interface CharacterAnimationProps {
  name: string;
  level: number;
  hp: number;
  maxHp: number;
  mp: number;
  maxMp: number;
  state?: CharacterState;
  direction?: CharacterDirection;
  classType?: string;
  race?: string;
  onStateComplete?: () => void;
}

const CLASS_COLORS: Record<string, string> = {
  warrior: '#ff6644',
  mage: '#4488ff',
  ranger: '#44ff88',
  priest: '#ffff44',
  assassin: '#8844ff',
  warlock: '#ff44ff'
};

const CLASS_ICONS: Record<string, string> = {
  warrior: '⚔️',
  mage: '🔮',
  ranger: '🏹',
  priest: '✝️',
  assassin: '🗡️',
  warlock: '☠️'
};

const RACE_ICONS: Record<string, string> = {
  human: '👤',
  elf: '🧝',
  dwarf: '⛏️',
  orc: '👹',
  undead: '💀',
  lightwing: '🦅',
  shadowblade: '🌙'
};

export function CharacterAnimation({
  name,
  level,
  hp,
  maxHp,
  mp,
  maxMp,
  state = 'idle',
  direction = 'down',
  classType = 'warrior',
  race = 'human',
  onStateComplete
}: CharacterAnimationProps) {
  const frameRef = useRef(0);
  const [currentState, setCurrentState] = useState<CharacterState>(state);
  const animationRef = useRef<number>();
  const lastStateRef = useRef<CharacterState>(state);

  useEffect(() => {
    if (state !== lastStateRef.current) {
      setCurrentState(state);
      frameRef.current = 0;
      lastStateRef.current = state;
    }
  }, [state]);

  useEffect(() => {
    const frameCounts: Record<CharacterState, number> = {
      idle: 4,
      walking: 6,
      running: 6,
      attacking: 6,
      casting: 8,
      hurt: 3,
      death: 5,
      victory: 6,
      level_up: 8
    };

    const frameDelays: Record<CharacterState, number> = {
      idle: 200,
      walking: 100,
      running: 80,
      attacking: 60,
      casting: 80,
      hurt: 100,
      death: 150,
      victory: 100,
      level_up: 80
    };

    const totalFrames = frameCounts[currentState];
    const delay = frameDelays[currentState];
    
    const animate = () => {
      frameRef.current = frameRef.current + 1;
      const f = frameRef.current;
      const next = f + 1;
      if (next >= totalFrames) {
        if (['attacking', 'casting', 'hurt', 'victory', 'level_up'].includes(currentState)) {
          onStateComplete?.();
          if (currentState !== 'death') {
            setCurrentState('idle');
          }
          frameRef.current = 0;
        }
        frameRef.current = 0;
      }
      animationRef.current = requestAnimationFrame(() => setTimeout(animate, delay));
    };

    animationRef.current = requestAnimationFrame(() => setTimeout(animate, delay));

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [currentState, onStateComplete]);

  const getAnimationStyle = () => {
    const baseStyle: React.CSSProperties = {
      transform: `scaleX(${direction === 'left' ? -1 : 1})`,
      transition: 'transform 0.1s'
    };

    const stateStyles: Record<CharacterState, React.CSSProperties> = {
      idle: { animation: 'idle 2s ease-in-out infinite' },
      walking: { animation: 'walk 0.5s steps(6) infinite' },
      running: { animation: 'run 0.3s steps(6) infinite' },
      attacking: { animation: 'attack 0.4s steps(6)' },
      casting: { animation: 'cast 0.6s steps(8)' },
      hurt: { animation: 'hurt 0.3s steps(3)', filter: 'brightness(2)' },
      death: { animation: 'death 1s steps(5) forwards', opacity: 0.5 },
      victory: { animation: 'victory 0.8s steps(6)' },
      level_up: { animation: 'levelUp 1s steps(8)', filter: 'brightness(1.5)' }
    };

    return { ...baseStyle, ...stateStyles[currentState] };
  };

  const hpPercent = (hp / maxHp) * 100;
  const mpPercent = (mp / maxMp) * 100;
  const classColor = CLASS_COLORS[classType] || '#ffffff';

  return (
    <div className="relative flex flex-col items-center">
      <div className="relative">
        <div
          className="relative w-20 h-20 flex items-center justify-center text-4xl"
          style={getAnimationStyle()}
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-b from-gray-700 to-gray-900 border-2 border-gray-600" />
          <div className="relative z-10">
            {RACE_ICONS[race] || '👤'}
          </div>
          <div className="absolute -bottom-1 -right-1 text-lg">
            {CLASS_ICONS[classType] || '⚔️'}
          </div>
        </div>

        {currentState === 'attacking' && (
          <div className="absolute inset-0 animate-ping">
            <div className="w-full h-full rounded-full border-2 border-yellow-400 opacity-50" />
          </div>
        )}

        {currentState === 'casting' && (
          <div className="absolute inset-0">
            <div className="w-full h-full rounded-full bg-blue-500/30 animate-pulse" />
          </div>
        )}

        {currentState === 'level_up' && (
          <div className="absolute -inset-4">
            <div className="w-full h-full rounded-full bg-yellow-500/20 animate-spin" style={{ animationDuration: '1s' }}>
              <div className="absolute inset-2 rounded-full border-2 border-yellow-400" />
            </div>
          </div>
        )}

        {currentState === 'hurt' && (
          <div className="absolute inset-0 bg-red-500/50 rounded-full animate-pulse" />
        )}
      </div>

      <div className="mt-2 text-center">
        <div className="text-sm font-bold" style={{ color: classColor }}>
          {name}
        </div>
        <div className="text-xs text-gray-400">Lv.{level}</div>
      </div>

      <div className="w-20 mt-1">
        <div className="flex items-center gap-1 mb-1">
          <span className="text-xs text-red-400 w-4">HP</span>
          <div className="flex-1 h-2 bg-gray-800 rounded overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-red-600 to-red-400 transition-all duration-300"
              style={{ width: `${hpPercent}%` }}
            />
          </div>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-xs text-blue-400 w-4">MP</span>
          <div className="flex-1 h-2 bg-gray-800 rounded overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-600 to-blue-400 transition-all duration-300"
              style={{ width: `${mpPercent}%` }}
            />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes idle {
          0%, 100% { transform: translateY(0) scaleX(${direction === 'left' ? -1 : 1}); }
          50% { transform: translateY(-3px) scaleX(${direction === 'left' ? -1 : 1}); }
        }
        @keyframes walk {
          0%, 100% { transform: translateY(0) scaleX(${direction === 'left' ? -1 : 1}); }
          25% { transform: translateY(-5px) scaleX(${direction === 'left' ? -1 : 1}); }
          75% { transform: translateY(-5px) scaleX(${direction === 'left' ? -1 : 1}); }
        }
        @keyframes run {
          0%, 100% { transform: translateY(0) translateX(0) scaleX(${direction === 'left' ? -1 : 1}); }
          25% { transform: translateY(-8px) translateX(2px) scaleX(${direction === 'left' ? -1 : 1}); }
          75% { transform: translateY(-8px) translateX(-2px) scaleX(${direction === 'left' ? -1 : 1}); }
        }
        @keyframes attack {
          0% { transform: translateX(0) scaleX(${direction === 'left' ? -1 : 1}); }
          30% { transform: translateX(10px) scaleX(${direction === 'left' ? -1 : 1}); }
          60% { transform: translateX(-5px) scaleX(${direction === 'left' ? -1 : 1}); }
          100% { transform: translateX(0) scaleX(${direction === 'left' ? -1 : 1}); }
        }
        @keyframes cast {
          0% { transform: scale(1) scaleX(${direction === 'left' ? -1 : 1}); }
          30% { transform: scale(1.1) scaleX(${direction === 'left' ? -1 : 1}); }
          60% { transform: scale(0.95) scaleX(${direction === 'left' ? -1 : 1}); }
          100% { transform: scale(1) scaleX(${direction === 'left' ? -1 : 1}); }
        }
        @keyframes hurt {
          0% { transform: translateX(0) scaleX(${direction === 'left' ? -1 : 1}); filter: brightness(2); }
          25% { transform: translateX(-10px) scaleX(${direction === 'left' ? -1 : 1}); filter: brightness(2); }
          50% { transform: translateX(10px) scaleX(${direction === 'left' ? -1 : 1}); filter: brightness(1.5); }
          75% { transform: translateX(-5px) scaleX(${direction === 'left' ? -1 : 1}); filter: brightness(1.2); }
          100% { transform: translateX(0) scaleX(${direction === 'left' ? -1 : 1}); filter: brightness(1); }
        }
        @keyframes death {
          0% { transform: rotate(0deg) scaleX(${direction === 'left' ? -1 : 1}); opacity: 1; }
          100% { transform: rotate(90deg) scaleX(${direction === 'left' ? -1 : 1}); opacity: 0.3; }
        }
        @keyframes victory {
          0% { transform: translateY(0) scale(1) scaleX(${direction === 'left' ? -1 : 1}); }
          50% { transform: translateY(-20px) scale(1.2) scaleX(${direction === 'left' ? -1 : 1}); }
          100% { transform: translateY(0) scale(1) scaleX(${direction === 'left' ? -1 : 1}); }
        }
        @keyframes levelUp {
          0% { transform: scale(1) scaleX(${direction === 'left' ? -1 : 1}); filter: brightness(1); }
          25% { transform: scale(1.3) scaleX(${direction === 'left' ? -1 : 1}); filter: brightness(2); }
          50% { transform: scale(1.1) scaleX(${direction === 'left' ? -1 : 1}); filter: brightness(1.5); }
          75% { transform: scale(1.2) scaleX(${direction === 'left' ? -1 : 1}); filter: brightness(1.8); }
          100% { transform: scale(1) scaleX(${direction === 'left' ? -1 : 1}); filter: brightness(1); }
        }
      `}</style>
    </div>
  );
}

export function MonsterAnimation({
  name,
  level,
  hp,
  maxHp,
  type = 'normal',
  element = 'physical',
  state = 'idle',
  onStateComplete: _onStateComplete
}: {
  name: string;
  level: number;
  hp: number;
  maxHp: number;
  type?: 'normal' | 'elite' | 'boss' | 'world_boss';
  element?: string;
  state?: 'idle' | 'attacking' | 'hurt' | 'death';
  onStateComplete?: () => void;
}) {
  const [currentState, setCurrentState] = useState(state);
  const [shake, setShake] = useState(false);

  useEffect(() => {
    if (state === 'hurt') {
      setShake(true);
      setTimeout(() => setShake(false), 200);
    }
    setCurrentState(state);
  }, [state]);

  const typeSizes: Record<string, { size: number; glow: string }> = {
    normal: { size: 48, glow: 'none' },
    elite: { size: 56, glow: '0 0 20px #A335EE' },
    boss: { size: 72, glow: '0 0 30px #FF8000' },
    world_boss: { size: 96, glow: '0 0 40px #E6CC80' }
  };

  const elementColors: Record<string, string> = {
    fire: '#ff4400',
    ice: '#44aaff',
    thunder: '#ffcc00',
    water: '#0088ff',
    earth: '#886644',
    wind: '#44ff88',
    light: '#ffdd44',
    shadow: '#8844cc',
    physical: '#888888'
  };

  const monsterIcons: Record<string, string> = {
    goblin: '👺',
    wolf: '🐺',
    dragon: '🐉',
    skeleton: '💀',
    slime: '🟢',
    spider: '🕷️',
    bat: '🦇',
    orc: '👹',
    demon: '😈',
    ghost: '👻',
    golem: '🗿',
    elemental: '🌀',
    boss: '👑',
    default: '👾'
  };

  const getMonsterIcon = () => {
    const lowerName = name.toLowerCase();
    for (const [key, icon] of Object.entries(monsterIcons)) {
      if (lowerName.includes(key)) return icon;
    }
    return monsterIcons.default;
  };

  const config = typeSizes[type];
  const elementColor = elementColors[element] || '#888888';
  const hpPercent = (hp / maxHp) * 100;

  return (
    <div className={`relative flex flex-col items-center ${shake ? 'animate-shake' : ''}`}>
      <div
        className="relative flex items-center justify-center"
        style={{
          width: config.size,
          height: config.size,
          boxShadow: config.glow,
          filter: currentState === 'hurt' ? 'brightness(2)' : 'none',
          transition: 'filter 0.1s'
        }}
      >
        <div
          className="absolute inset-0 rounded-full opacity-30"
          style={{
            background: `radial-gradient(circle, ${elementColor} 0%, transparent 70%)`,
            animation: currentState === 'idle' ? 'pulse 2s ease-in-out infinite' : 'none'
          }}
        />
        
        <span style={{ fontSize: config.size * 0.6 }}>
          {getMonsterIcon()}
        </span>

        {currentState === 'attacking' && (
          <div className="absolute -inset-2 border-2 border-red-500 rounded-full animate-ping opacity-50" />
        )}
      </div>

      <div className="mt-2 text-center">
        <div
          className="text-sm font-bold"
          style={{
            color: type === 'world_boss' ? '#E6CC80' : type === 'boss' ? '#FF8000' : type === 'elite' ? '#A335EE' : '#ffffff'
          }}
        >
          {name}
        </div>
        <div className="text-xs text-gray-400">Lv.{level}</div>
      </div>

      <div className="w-16 mt-1">
        <div className="flex items-center gap-1">
          <div className="flex-1 h-2 bg-gray-800 rounded overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-red-600 to-red-400 transition-all duration-300"
              style={{ width: `${hpPercent}%` }}
            />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.3; }
          50% { transform: scale(1.1); opacity: 0.5; }
        }
        .animate-shake {
          animation: shake 0.2s ease-in-out;
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
      `}</style>
    </div>
  );
}

export function DamageNumber({
  value,
  type = 'damage',
  x,
  y,
  onComplete
}: {
  value: number;
  type?: 'damage' | 'critical' | 'heal' | 'miss' | 'dodge';
  x: number;
  y: number;
  onComplete?: () => void;
}) {
  const [offset, setOffset] = useState(0);
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    const startTime = Date.now();
    const duration = 1000;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = elapsed / duration;

      setOffset(progress * 50);
      setOpacity(1 - progress);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        onComplete?.();
      }
    };

    animate();
  }, [onComplete]);

  const colors: Record<string, string> = {
    damage: '#ff4444',
    critical: '#ff0000',
    heal: '#44ff44',
    miss: '#888888',
    dodge: '#aaffaa'
  };

  const sizes: Record<string, number> = {
    damage: 18,
    critical: 28,
    heal: 20,
    miss: 16,
    dodge: 16
  };

  const prefixes: Record<string, string> = {
    damage: '-',
    critical: '💥-',
    heal: '+',
    miss: 'MISS',
    dodge: 'DODGE'
  };

  const displayValue = type === 'miss' || type === 'dodge' ? '' : value;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y - offset,
        color: colors[type],
        fontSize: sizes[type],
        fontWeight: 'bold',
        opacity,
        textShadow: '0 0 5px rgba(0,0,0,0.8)',
        pointerEvents: 'none',
        zIndex: 1000
      }}
    >
      {prefixes[type]}{displayValue}
    </div>
  );
}
