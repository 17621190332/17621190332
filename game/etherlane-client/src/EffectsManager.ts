export type EffectType = 
  | 'fire' | 'ice' | 'thunder' | 'water' | 'earth' | 'wind' | 'light' | 'shadow'
  | 'heal' | 'buff' | 'debuff' | 'level_up' | 'critical' | 'miss' | 'dodge'
  | 'sword_slash' | 'arrow' | 'magic_circle' | 'explosion' | 'poison' | 'curse';

export interface ParticleConfig {
  id: string;
  type: EffectType;
  x: number;
  y: number;
  targetX?: number;
  targetY?: number;
  duration: number;
  startTime: number;
  color: string;
  size: number;
  count: number;
  speed: number;
  spread: number;
  gravity: number;
  fadeOut: boolean;
  rotation?: number;
  scale?: number;
  text?: string;
  icon?: string;
}

export interface FloatingText {
  id: string;
  text: string;
  x: number;
  y: number;
  color: string;
  fontSize: number;
  duration: number;
  startTime: number;
  type: 'damage' | 'heal' | 'critical' | 'miss' | 'buff' | 'debuff' | 'exp' | 'gold' | 'level_up';
  floatUp: boolean;
  shake?: boolean;
}

export interface ScreenEffect {
  id: string;
  type: 'flash' | 'shake' | 'vignette' | 'blur' | 'color_overlay';
  intensity: number;
  duration: number;
  startTime: number;
  color?: string;
}

export interface CharacterAnimation {
  id: string;
  type: 'idle' | 'attack' | 'defend' | 'cast' | 'hurt' | 'death' | 'victory' | 'level_up' | 'heal';
  startTime: number;
  duration: number;
  loop: boolean;
}

const EFFECT_COLORS: Record<EffectType, string> = {
  fire: '#ff4400',
  ice: '#44aaff',
  thunder: '#ffcc00',
  water: '#0088ff',
  earth: '#886644',
  wind: '#44ff88',
  light: '#ffdd44',
  shadow: '#8844cc',
  heal: '#44ff44',
  buff: '#44ffff',
  debuff: '#ff44ff',
  level_up: '#ffd700',
  critical: '#ff0000',
  miss: '#888888',
  dodge: '#aaffaa',
  sword_slash: '#ffffff',
  arrow: '#88ff88',
  magic_circle: '#8844ff',
  explosion: '#ff8800',
  poison: '#44ff44',
  curse: '#880044'
};

const EFFECT_ICONS: Record<EffectType, string> = {
  fire: '🔥',
  ice: '❄️',
  thunder: '⚡',
  water: '💧',
  earth: '🪨',
  wind: '💨',
  light: '✨',
  shadow: '🌑',
  heal: '💚',
  buff: '⬆️',
  debuff: '⬇️',
  level_up: '⭐',
  critical: '💥',
  miss: '💨',
  dodge: '🔄',
  sword_slash: '⚔️',
  arrow: '🏹',
  magic_circle: '🔮',
  explosion: '💥',
  poison: '☠️',
  curse: '💀'
};

export class EffectsManager {
  private particles: ParticleConfig[] = [];
  private floatingTexts: FloatingText[] = [];
  private screenEffects: ScreenEffect[] = [];
  private characterAnimations: CharacterAnimation[] = [];
  private listeners: Set<() => void> = new Set();
  private nextId = 0;

  subscribe(listener: () => void) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify() {
    this.listeners.forEach(l => l());
  }

  private generateId(): string {
    return `effect_${++this.nextId}_${Date.now()}`;
  }

  createParticleEffect(
    type: EffectType,
    x: number,
    y: number,
    options: Partial<ParticleConfig> = {}
  ): string {
    const id = this.generateId();
    const config: ParticleConfig = {
      id,
      type,
      x,
      y,
      duration: options.duration || 1000,
      startTime: Date.now(),
      color: options.color || EFFECT_COLORS[type],
      size: options.size || 10,
      count: options.count || 20,
      speed: options.speed || 5,
      spread: options.spread || 360,
      gravity: options.gravity || 0,
      fadeOut: options.fadeOut !== false,
      ...options
    };
    
    this.particles.push(config);
    this.notify();
    return id;
  }

  createFloatingText(
    text: string,
    x: number,
    y: number,
    type: FloatingText['type'],
    options: Partial<FloatingText> = {}
  ): string {
    const id = this.generateId();
    const colors: Record<FloatingText['type'], string> = {
      damage: '#ff4444',
      heal: '#44ff44',
      critical: '#ff0000',
      miss: '#888888',
      buff: '#44ffff',
      debuff: '#ff44ff',
      exp: '#ffff44',
      gold: '#ffd700',
      level_up: '#ffd700'
    };
    
    const config: FloatingText = {
      id,
      text,
      x,
      y,
      color: options.color || colors[type],
      fontSize: type === 'critical' || type === 'level_up' ? 24 : 16,
      duration: options.duration || 1500,
      startTime: Date.now(),
      type,
      floatUp: true,
      shake: type === 'critical',
      ...options
    };
    
    this.floatingTexts.push(config);
    this.notify();
    return id;
  }

  createScreenEffect(
    type: ScreenEffect['type'],
    intensity: number,
    duration: number,
    color?: string
  ): string {
    const id = this.generateId();
    const config: ScreenEffect = {
      id,
      type,
      intensity,
      duration,
      startTime: Date.now(),
      color
    };
    
    this.screenEffects.push(config);
    this.notify();
    return id;
  }

  createCharacterAnimation(
    type: CharacterAnimation['type'],
    duration: number = 500,
    loop: boolean = false
  ): string {
    const id = this.generateId();
    const config: CharacterAnimation = {
      id,
      type,
      startTime: Date.now(),
      duration,
      loop
    };
    
    this.characterAnimations.push(config);
    this.notify();
    return id;
  }

  createDamageEffect(damage: number, x: number, y: number, isCritical: boolean = false) {
    this.createFloatingText(
      `-${damage}`,
      x + (Math.random() - 0.5) * 40,
      y,
      isCritical ? 'critical' : 'damage',
      { fontSize: isCritical ? 28 : 18, shake: isCritical }
    );
    
    if (isCritical) {
      this.createScreenEffect('shake', 0.3, 200);
    }
  }

  createHealEffect(amount: number, x: number, y: number) {
    this.createFloatingText(`+${amount}`, x, y, 'heal');
    this.createParticleEffect('heal', x, y, { count: 15, speed: 3, gravity: -0.5 });
  }

  createLevelUpEffect(x: number, y: number) {
    this.createFloatingText('LEVEL UP!', x, y, 'level_up', { fontSize: 32, duration: 2000 });
    this.createParticleEffect('level_up', x, y, { count: 50, speed: 8, duration: 2000 });
    this.createScreenEffect('flash', 0.5, 500, '#ffd700');
  }

  createSkillEffect(skillType: EffectType, x: number, y: number, targetX?: number, targetY?: number) {
    this.createParticleEffect(skillType, x, y, { 
      count: 30, 
      speed: 6,
      targetX,
      targetY,
      duration: 800
    });
  }

  createCombatHitEffect(x: number, y: number, effectType: EffectType = 'sword_slash') {
    this.createParticleEffect(effectType, x, y, { count: 25, speed: 8, duration: 400 });
  }

  getParticles(): ParticleConfig[] {
    return this.particles.filter(p => Date.now() - p.startTime < p.duration);
  }

  getFloatingTexts(): FloatingText[] {
    return this.floatingTexts.filter(t => Date.now() - t.startTime < t.duration);
  }

  getScreenEffects(): ScreenEffect[] {
    return this.screenEffects.filter(e => Date.now() - e.startTime < e.duration);
  }

  getCharacterAnimations(): CharacterAnimation[] {
    return this.characterAnimations.filter(a => a.loop || Date.now() - a.startTime < a.duration);
  }

  clear() {
    this.particles = [];
    this.floatingTexts = [];
    this.screenEffects = [];
    this.characterAnimations = [];
    this.notify();
  }

  update() {
    const now = Date.now();
    this.particles = this.particles.filter(p => now - p.startTime < p.duration);
    this.floatingTexts = this.floatingTexts.filter(t => now - t.startTime < t.duration);
    this.screenEffects = this.screenEffects.filter(e => now - e.startTime < e.duration);
    this.characterAnimations = this.characterAnimations.filter(a => a.loop || now - a.startTime < a.duration);
    this.notify();
  }
}

export const effectsManager = new EffectsManager();

export function getEffectColor(type: EffectType): string {
  return EFFECT_COLORS[type];
}

export function getEffectIcon(type: EffectType): string {
  return EFFECT_ICONS[type];
}
