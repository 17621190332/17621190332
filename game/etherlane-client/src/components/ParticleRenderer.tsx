import { useEffect, useRef, useState, useCallback } from 'react';
import { effectsManager, ParticleConfig, FloatingText, ScreenEffect } from '../EffectsManager';

interface ParticleRendererProps {
  width: number;
  height: number;
}

export function ParticleRenderer({ width, height }: ParticleRendererProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const [, forceUpdate] = useState({});

  useEffect(() => {
    const unsubscribe = effectsManager.subscribe(() => forceUpdate({}));
    return () => { unsubscribe(); };
  }, []);

  const renderParticle = useCallback((ctx: CanvasRenderingContext2D, particle: ParticleConfig, progress: number) => {
    const alpha = particle.fadeOut ? 1 - progress : 1;
    const size = particle.size * (1 - progress * 0.5);
    
    ctx.save();
    ctx.globalAlpha = alpha;
    
    const angle = (particle.spread / 360) * Math.PI * 2;
    const distance = progress * particle.speed * 50;
    const x = particle.x + Math.cos(angle) * distance;
    const y = particle.y + Math.sin(angle) * distance + particle.gravity * progress * 100;
    
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, size);
    gradient.addColorStop(0, particle.color);
    gradient.addColorStop(1, 'transparent');
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.restore();
  }, []);

  const renderFloatingText = useCallback((ctx: CanvasRenderingContext2D, text: FloatingText, progress: number) => {
    const y = text.y - progress * 50;
    const alpha = 1 - progress;
    
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = `bold ${text.fontSize}px Arial`;
    ctx.textAlign = 'center';
    ctx.fillStyle = text.color;
    
    if (text.shake) {
      const shakeX = Math.sin(progress * 20) * 3;
      ctx.fillText(text.text, text.x + shakeX, y);
    } else {
      ctx.fillText(text.text, text.x, y);
    }
    
    ctx.strokeStyle = 'rgba(0,0,0,0.5)';
    ctx.lineWidth = 2;
    ctx.strokeText(text.text, text.x, y);
    
    ctx.restore();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      
      const particles = effectsManager.getParticles();
      const floatingTexts = effectsManager.getFloatingTexts();
      
      particles.forEach(particle => {
        const progress = (Date.now() - particle.startTime) / particle.duration;
        for (let i = 0; i < particle.count; i++) {
          const offsetX = (Math.random() - 0.5) * particle.spread;
          const offsetY = (Math.random() - 0.5) * particle.spread;
          renderParticle(ctx, {
            ...particle,
            x: particle.x + offsetX,
            y: particle.y + offsetY,
            spread: Math.random() * 360
          }, progress);
        }
      });
      
      floatingTexts.forEach(text => {
        const progress = (Date.now() - text.startTime) / text.duration;
        renderFloatingText(ctx, text, progress);
      });
      
      animationRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [width, height, renderParticle, renderFloatingText]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        pointerEvents: 'none',
        zIndex: 1000
      }}
    />
  );
}

export function ScreenEffectOverlay() {
  const [effects, setEffects] = useState<ScreenEffect[]>([]);
  
  useEffect(() => {
    const unsubscribe = effectsManager.subscribe(() => {
      setEffects(effectsManager.getScreenEffects());
    });
    
    const interval = setInterval(() => {
      setEffects(effectsManager.getScreenEffects());
    }, 16);
    
    return () => {
      unsubscribe();
      clearInterval(interval);
    };
  }, []);

  const activeEffect = effects[0];
  if (!activeEffect) return null;

  const progress = (Date.now() - activeEffect.startTime) / activeEffect.duration;
  const intensity = activeEffect.intensity * (1 - progress);

  switch (activeEffect.type) {
    case 'flash':
      return (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: activeEffect.color || '#ffffff',
            opacity: intensity * 0.5,
            pointerEvents: 'none',
            zIndex: 9999
          }}
        />
      );
    case 'shake':
      return (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            transform: `translate(${Math.sin(Date.now() * 0.1) * intensity * 10}px, ${Math.cos(Date.now() * 0.1) * intensity * 5}px)`,
            pointerEvents: 'none',
            zIndex: 9998
          }}
        >
          <style>{`
            @keyframes shake {
              0%, 100% { transform: translateX(0); }
              25% { transform: translateX(-${intensity * 5}px); }
              75% { transform: translateX(${intensity * 5}px); }
            }
          `}</style>
        </div>
      );
    case 'vignette':
      return (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,${intensity}) 100%)`,
            pointerEvents: 'none',
            zIndex: 9997
          }}
        />
      );
    default:
      return null;
  }
}

export function CombatEffect({ type, x, y, onComplete }: { 
  type: 'slash' | 'impact' | 'magic' | 'heal' | 'fire' | 'ice' | 'thunder';
  x: number;
  y: number;
  onComplete?: () => void;
}) {
  const [frame, setFrame] = useState(0);
  const totalFrames = 12;
  
  useEffect(() => {
    const interval = setInterval(() => {
      setFrame(f => {
        if (f >= totalFrames - 1) {
          clearInterval(interval);
          onComplete?.();
          return f;
        }
        return f + 1;
      });
    }, 50);
    
    return () => clearInterval(interval);
  }, [onComplete]);

  const effectStyles: Record<string, { color: string; size: number; shape: string }> = {
    slash: { color: '#ffffff', size: 60, shape: 'arc' },
    impact: { color: '#ffaa00', size: 50, shape: 'circle' },
    magic: { color: '#8844ff', size: 70, shape: 'star' },
    heal: { color: '#44ff44', size: 55, shape: 'cross' },
    fire: { color: '#ff4400', size: 65, shape: 'flame' },
    ice: { color: '#44aaff', size: 60, shape: 'crystal' },
    thunder: { color: '#ffcc00', size: 75, shape: 'bolt' }
  };

  const effect = effectStyles[type];
  const progress = frame / totalFrames;
  const scale = 0.5 + progress * 0.5;
  const alpha = 1 - progress;

  return (
    <div
      style={{
        position: 'absolute',
        left: x - effect.size / 2,
        top: y - effect.size / 2,
        width: effect.size,
        height: effect.size,
        transform: `scale(${scale})`,
        opacity: alpha,
        pointerEvents: 'none',
        zIndex: 100
      }}
    >
      <svg viewBox="0 0 100 100" width={effect.size} height={effect.size}>
        {effect.shape === 'arc' && (
          <path
            d="M 10 50 Q 50 10 90 50"
            fill="none"
            stroke={effect.color}
            strokeWidth="4"
            strokeLinecap="round"
          />
        )}
        {effect.shape === 'circle' && (
          <circle cx="50" cy="50" r={40 * progress} fill="none" stroke={effect.color} strokeWidth="3" />
        )}
        {effect.shape === 'star' && (
          <polygon
            points="50,10 61,40 95,40 68,60 79,90 50,70 21,90 32,60 5,40 39,40"
            fill={effect.color}
            opacity={0.8}
          />
        )}
        {effect.shape === 'cross' && (
          <path d="M 50 20 L 50 80 M 20 50 L 80 50" stroke={effect.color} strokeWidth="6" strokeLinecap="round" />
        )}
        {effect.shape === 'flame' && (
          <path
            d="M 50 10 Q 70 40 60 60 Q 80 50 70 80 Q 50 100 30 80 Q 20 50 40 60 Q 30 40 50 10"
            fill={effect.color}
          />
        )}
        {effect.shape === 'crystal' && (
          <polygon
            points="50,5 65,35 95,50 65,65 50,95 35,65 5,50 35,35"
            fill={effect.color}
            opacity={0.8}
          />
        )}
        {effect.shape === 'bolt' && (
          <path
            d="M 55 5 L 35 45 L 50 45 L 45 95 L 65 50 L 50 50 Z"
            fill={effect.color}
          />
        )}
      </svg>
    </div>
  );
}

export function SkillEffectAnimation({ skillType, x, y, onComplete }: {
  skillType: string;
  x: number;
  y: number;
  onComplete?: () => void;
}) {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; vx: number; vy: number; size: number; color: string }>>([]);
  
  useEffect(() => {
    const colors: Record<string, string> = {
      fire: '#ff4400',
      ice: '#44aaff',
      thunder: '#ffcc00',
      water: '#0088ff',
      earth: '#886644',
      wind: '#44ff88',
      light: '#ffdd44',
      shadow: '#8844cc',
      heal: '#44ff44'
    };
    
    const color = colors[skillType] || '#ffffff';
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x,
      y,
      vx: (Math.random() - 0.5) * 10,
      vy: (Math.random() - 0.5) * 10,
      size: 5 + Math.random() * 10,
      color
    }));
    
    setParticles(newParticles);
    
    const timeout = setTimeout(() => {
      onComplete?.();
    }, 500);
    
    return () => clearTimeout(timeout);
  }, [skillType, x, y, onComplete]);

  return (
    <div style={{ position: 'absolute', left: 0, top: 0, pointerEvents: 'none', zIndex: 100 }}>
      {particles.map(p => (
        <div
          key={p.id}
          style={{
            position: 'absolute',
            left: p.x + p.vx * 5,
            top: p.y + p.vy * 5,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            borderRadius: '50%',
            opacity: 0.8,
            animation: 'particleFade 0.5s ease-out forwards'
          }}
        />
      ))}
      <style>{`
        @keyframes particleFade {
          0% { opacity: 0.8; transform: scale(1); }
          100% { opacity: 0; transform: scale(0.5); }
        }
      `}</style>
    </div>
  );
}
