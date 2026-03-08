import { useState, useEffect, useRef } from 'react';

export interface SkillEffectConfig {
  id: string;
  name: string;
  nameCn: string;
  type: 'damage' | 'heal' | 'buff' | 'debuff' | 'summon' | 'area';
  element: 'fire' | 'ice' | 'thunder' | 'water' | 'earth' | 'wind' | 'light' | 'shadow' | 'physical';
  animation: SkillAnimation;
  particles: ParticleConfig[];
  sound?: string;
  cooldown: number;
  castTime: number;
}

export interface SkillAnimation {
  type: 'projectile' | 'beam' | 'explosion' | 'wave' | 'summon' | 'aura' | 'slash' | 'chain';
  duration: number;
  delay: number;
  scale: number;
  rotation?: number;
  followTarget: boolean;
}

export interface ParticleConfig {
  type: 'spark' | 'trail' | 'burst' | 'spiral' | 'ring' | 'wave' | 'smoke' | 'glow';
  count: number;
  size: number;
  speed: number;
  lifetime: number;
  color: string;
  spread: number;
  gravity: number;
  fadeOut: boolean;
}

const SKILL_EFFECTS: Record<string, SkillEffectConfig> = {
  fireball: {
    id: 'fireball',
    name: 'Fireball',
    nameCn: '火球术',
    type: 'damage',
    element: 'fire',
    animation: { type: 'projectile', duration: 800, delay: 200, scale: 1, followTarget: true },
    particles: [
      { type: 'trail', count: 20, size: 8, speed: 5, lifetime: 500, color: '#ff4400', spread: 30, gravity: 0, fadeOut: true },
      { type: 'burst', count: 30, size: 6, speed: 8, lifetime: 300, color: '#ffaa00', spread: 360, gravity: 0.5, fadeOut: true }
    ],
    cooldown: 3,
    castTime: 500
  },
  ice_spike: {
    id: 'ice_spike',
    name: 'Ice Spike',
    nameCn: '冰锥术',
    type: 'damage',
    element: 'ice',
    animation: { type: 'projectile', duration: 600, delay: 100, scale: 1.2, followTarget: true },
    particles: [
      { type: 'trail', count: 15, size: 6, speed: 8, lifetime: 400, color: '#44aaff', spread: 20, gravity: -0.2, fadeOut: true },
      { type: 'burst', count: 20, size: 4, speed: 6, lifetime: 400, color: '#88ddff', spread: 180, gravity: 0.3, fadeOut: true }
    ],
    cooldown: 2,
    castTime: 300
  },
  thunder_strike: {
    id: 'thunder_strike',
    name: 'Thunder Strike',
    nameCn: '雷击',
    type: 'damage',
    element: 'thunder',
    animation: { type: 'beam', duration: 400, delay: 0, scale: 1.5, followTarget: false },
    particles: [
      { type: 'burst', count: 40, size: 4, speed: 15, lifetime: 200, color: '#ffcc00', spread: 360, gravity: 0, fadeOut: true },
      { type: 'ring', count: 3, size: 30, speed: 10, lifetime: 500, color: '#ffff88', spread: 0, gravity: 0, fadeOut: true }
    ],
    cooldown: 5,
    castTime: 200
  },
  healing_light: {
    id: 'healing_light',
    name: 'Healing Light',
    nameCn: '治愈之光',
    type: 'heal',
    element: 'light',
    animation: { type: 'aura', duration: 1500, delay: 0, scale: 1, followTarget: true },
    particles: [
      { type: 'spiral', count: 25, size: 5, speed: 3, lifetime: 1000, color: '#44ff44', spread: 180, gravity: -0.5, fadeOut: true },
      { type: 'glow', count: 1, size: 50, speed: 0, lifetime: 1500, color: '#88ff88', spread: 0, gravity: 0, fadeOut: true }
    ],
    cooldown: 8,
    castTime: 800
  },
  sword_slash: {
    id: 'sword_slash',
    name: 'Sword Slash',
    nameCn: '剑气斩',
    type: 'damage',
    element: 'physical',
    animation: { type: 'slash', duration: 300, delay: 0, scale: 1.5, rotation: 45, followTarget: true },
    particles: [
      { type: 'trail', count: 10, size: 4, speed: 10, lifetime: 200, color: '#ffffff', spread: 60, gravity: 0, fadeOut: true }
    ],
    cooldown: 1,
    castTime: 0
  },
  shadow_bolt: {
    id: 'shadow_bolt',
    name: 'Shadow Bolt',
    nameCn: '暗影箭',
    type: 'damage',
    element: 'shadow',
    animation: { type: 'projectile', duration: 700, delay: 150, scale: 0.8, followTarget: true },
    particles: [
      { type: 'trail', count: 15, size: 6, speed: 6, lifetime: 600, color: '#8844cc', spread: 40, gravity: 0, fadeOut: true },
      { type: 'smoke', count: 8, size: 10, speed: 2, lifetime: 800, color: '#440066', spread: 90, gravity: -0.3, fadeOut: true }
    ],
    cooldown: 2,
    castTime: 400
  },
  earth_quake: {
    id: 'earth_quake',
    name: 'Earthquake',
    nameCn: '地震',
    type: 'area',
    element: 'earth',
    animation: { type: 'wave', duration: 1200, delay: 300, scale: 2, followTarget: false },
    particles: [
      { type: 'burst', count: 50, size: 8, speed: 5, lifetime: 600, color: '#886644', spread: 360, gravity: 1, fadeOut: true },
      { type: 'ring', count: 5, size: 50, speed: 8, lifetime: 800, color: '#aa8866', spread: 0, gravity: 0, fadeOut: true }
    ],
    cooldown: 10,
    castTime: 1000
  },
  wind_blade: {
    id: 'wind_blade',
    name: 'Wind Blade',
    nameCn: '风刃',
    type: 'damage',
    element: 'wind',
    animation: { type: 'projectile', duration: 500, delay: 50, scale: 0.6, followTarget: true },
    particles: [
      { type: 'trail', count: 8, size: 3, speed: 12, lifetime: 300, color: '#44ff88', spread: 15, gravity: 0, fadeOut: true }
    ],
    cooldown: 1,
    castTime: 100
  }
};

export function SkillEffectRenderer({
  skillId,
  startX,
  startY,
  endX,
  endY,
  onComplete
}: {
  skillId: string;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  onComplete?: () => void;
}) {
  const [particles, setParticles] = useState<Array<{
    id: number;
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    color: string;
    alpha: number;
    lifetime: number;
    startTime: number;
  }>>([]);
  const [projectilePos, setProjectilePos] = useState({ x: startX, y: startY });
  const [phase, setPhase] = useState<'cast' | 'projectile' | 'impact' | 'done'>('cast');
  const animationRef = useRef<number>();
  const startTimeRef = useRef(Date.now());

  const skill = SKILL_EFFECTS[skillId] || SKILL_EFFECTS.fireball;

  useEffect(() => {
    const animate = () => {
      const elapsed = Date.now() - startTimeRef.current;
      const anim = skill.animation;

      if (elapsed < anim.delay) {
        setPhase('cast');
      } else if (elapsed < anim.delay + anim.duration) {
        setPhase('projectile');
        const progress = (elapsed - anim.delay) / anim.duration;
        
        if (anim.type === 'projectile') {
          const eased = 1 - Math.pow(1 - progress, 2);
          setProjectilePos({
            x: startX + (endX - startX) * eased,
            y: startY + (endY - startY) * eased
          });
        } else if (anim.type === 'beam') {
          setProjectilePos({ x: endX, y: endY });
        }
      } else if (elapsed < anim.delay + anim.duration + 500) {
        setPhase('impact');
      } else {
        setPhase('done');
        onComplete?.();
        return;
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [skill, startX, startY, endX, endY, onComplete]);

  useEffect(() => {
    if (phase === 'projectile' || phase === 'impact') {
      const newParticles: typeof particles = [];
      
      skill.particles.forEach(pConfig => {
        for (let i = 0; i < pConfig.count; i++) {
          const angle = (Math.random() * pConfig.spread - pConfig.spread / 2) * Math.PI / 180;
          const speed = pConfig.speed * (0.5 + Math.random());
          
          newParticles.push({
            id: Date.now() + i,
            x: phase === 'impact' ? endX : projectilePos.x,
            y: phase === 'impact' ? endY : projectilePos.y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed + pConfig.gravity,
            size: pConfig.size * (0.5 + Math.random()),
            color: pConfig.color,
            alpha: 1,
            lifetime: pConfig.lifetime,
            startTime: Date.now()
          });
        }
      });

      setParticles(prev => [...prev, ...newParticles]);
    }
  }, [phase, skill, projectilePos, endX, endY]);

  useEffect(() => {
    const interval = setInterval(() => {
      setParticles(prev => 
        prev
          .map(p => ({
            ...p,
            x: p.x + p.vx,
            y: p.y + p.vy,
            vy: p.vy + 0.1,
            alpha: Math.max(0, 1 - (Date.now() - p.startTime) / p.lifetime)
          }))
          .filter(p => Date.now() - p.startTime < p.lifetime)
      );
    }, 16);

    return () => clearInterval(interval);
  }, []);

  if (phase === 'done') return null;

  return (
    <div style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 100 }}>
      {phase === 'cast' && (
        <div
          style={{
            position: 'absolute',
            left: startX - 20,
            top: startY - 20,
            width: 40,
            height: 40,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${skill.particles[0]?.color || '#fff'} 0%, transparent 70%)`,
            animation: 'castGlow 0.3s ease-out'
          }}
        />
      )}

      {(phase === 'projectile' || phase === 'impact') && (
        <div
          style={{
            position: 'absolute',
            left: projectilePos.x - 15,
            top: projectilePos.y - 15,
            width: 30,
            height: 30,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${skill.particles[0]?.color || '#fff'} 0%, ${skill.particles[0]?.color || '#fff'}80 50%, transparent 100%)`,
            boxShadow: `0 0 20px ${skill.particles[0]?.color || '#fff'}`,
            transform: `scale(${skill.animation.scale})`
          }}
        />
      )}

      {particles.map(p => (
        <div
          key={p.id}
          style={{
            position: 'absolute',
            left: p.x - p.size / 2,
            top: p.y - p.size / 2,
            width: p.size,
            height: p.size,
            borderRadius: '50%',
            backgroundColor: p.color,
            opacity: p.alpha,
            boxShadow: `0 0 ${p.size}px ${p.color}`
          }}
        />
      ))}

      {phase === 'impact' && (
        <div
          style={{
            position: 'absolute',
            left: endX - 50,
            top: endY - 50,
            width: 100,
            height: 100,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${skill.particles[0]?.color || '#fff'}40 0%, transparent 70%)`,
            animation: 'impactExpand 0.5s ease-out'
          }}
        />
      )}

      <style>{`
        @keyframes castGlow {
          0% { transform: scale(0); opacity: 0; }
          50% { transform: scale(1.5); opacity: 1; }
          100% { transform: scale(1); opacity: 0.5; }
        }
        @keyframes impactExpand {
          0% { transform: scale(0); opacity: 1; }
          100% { transform: scale(2); opacity: 0; }
        }
      `}</style>
    </div>
  );
}

export function ComboEffect({ count, x, y }: { count: number; x: number; y: number }) {
  const [visible, setVisible] = useState(true);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    setScale(1 + count * 0.1);
    
    const timer = setTimeout(() => {
      setVisible(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, [count]);

  if (!visible || count < 2) return null;

  const colors = ['#ff4444', '#ff8800', '#ffcc00', '#44ff44', '#44aaff', '#8844ff'];
  const color = colors[Math.min(count - 2, colors.length - 1)];

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y - 30,
        transform: `translateX(-50%) scale(${scale})`,
        color,
        fontSize: 16 + count * 2,
        fontWeight: 'bold',
        textShadow: `0 0 10px ${color}, 0 0 20px ${color}`,
        animation: 'comboPop 0.3s ease-out',
        zIndex: 1000
      }}
    >
      {count} COMBO!
      <style>{`
        @keyframes comboPop {
          0% { transform: translateX(-50%) scale(0.5); opacity: 0; }
          50% { transform: translateX(-50%) scale(${scale * 1.2}); opacity: 1; }
          100% { transform: translateX(-50%) scale(${scale}); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

export function ChainLightning({
  points,
  color = '#ffcc00',
  duration = 500,
  onComplete
}: {
  points: Array<{ x: number; y: number }>;
  color?: string;
  duration?: number;
  onComplete?: () => void;
}) {
  const [progress, setProgress] = useState(0);
  const animationRef = useRef<number>();

  useEffect(() => {
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const p = Math.min(elapsed / duration, 1);
      setProgress(p);

      if (p < 1) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        onComplete?.();
      }
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [duration, onComplete]);

  if (points.length < 2 || progress === 0) return null;

  const currentPointIndex = Math.floor(progress * (points.length - 1));

  const generateLightningPath = (start: { x: number; y: number }, end: { x: number; y: number }) => {
    const segments = 8;
    let path = `M ${start.x} ${start.y}`;
    
    for (let i = 1; i <= segments; i++) {
      const t = i / segments;
      const x = start.x + (end.x - start.x) * t + (Math.random() - 0.5) * 20;
      const y = start.y + (end.y - start.y) * t + (Math.random() - 0.5) * 20;
      path += ` L ${x} ${y}`;
    }
    
    return path;
  };

  return (
    <svg style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 100 }}>
      {points.slice(0, currentPointIndex + 1).map((point, i) => {
        if (i === 0) return null;
        const prevPoint = points[i - 1];
        return (
          <g key={i}>
            <path
              d={generateLightningPath(prevPoint, point)}
              fill="none"
              stroke={color}
              strokeWidth="3"
              opacity={i === currentPointIndex ? 1 : 0.5}
              style={{
                filter: `drop-shadow(0 0 5px ${color}) drop-shadow(0 0 10px ${color})`
              }}
            />
            <circle cx={point.x} cy={point.y} r="5" fill={color} opacity="0.8">
              <animate attributeName="r" values="5;10;5" dur="0.2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.8;0.4;0.8" dur="0.2s" repeatCount="indefinite" />
            </circle>
          </g>
        );
      })}
    </svg>
  );
}

export function AuraEffect({
  x,
  y,
  radius = 50,
  color = '#8ac4ff',
  duration: _duration = 2000,
  pulseSpeed = 1
}: {
  x: number;
  y: number;
  radius?: number;
  color?: string;
  duration?: number;
  pulseSpeed?: number;
}) {
  return (
    <div
      style={{
        position: 'absolute',
        left: x - radius,
        top: y - radius,
        width: radius * 2,
        height: radius * 2,
        pointerEvents: 'none',
        zIndex: 50
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${color}40 0%, ${color}20 50%, transparent 70%)`,
          animation: `auraPulse ${2 / pulseSpeed}s ease-in-out infinite`
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: -10,
          borderRadius: '50%',
          border: `2px solid ${color}60`,
          animation: `auraRing ${3 / pulseSpeed}s ease-in-out infinite`
        }}
      />
      <style>{`
        @keyframes auraPulse {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.1); opacity: 1; }
        }
        @keyframes auraRing {
          0%, 100% { transform: scale(1); opacity: 0.5; }
          50% { transform: scale(1.2); opacity: 0.2; }
        }
      `}</style>
    </div>
  );
}

export function getSkillEffect(skillId: string): SkillEffectConfig | undefined {
  return SKILL_EFFECTS[skillId];
}

export function getAllSkillEffects(): Record<string, SkillEffectConfig> {
  return SKILL_EFFECTS;
}
