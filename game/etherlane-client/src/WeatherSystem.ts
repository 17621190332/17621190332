export type WeatherType = 'clear' | 'cloudy' | 'rain' | 'storm' | 'snow' | 'fog' | 'sandstorm' | 'aurora';

export interface WeatherConfig {
  type: WeatherType;
  intensity: number;
  windDirection: number;
  windSpeed: number;
  particleCount: number;
  particleSpeed: number;
  particleSize: number;
  color: string;
  opacity: number;
  ambientSound?: string;
  lightModifier: number;
  fogDensity: number;
}

export interface TimeOfDay {
  hour: number;
  phase: 'dawn' | 'morning' | 'noon' | 'afternoon' | 'dusk' | 'evening' | 'night' | 'midnight';
  sunPosition: { x: number; y: number };
  ambientLight: { r: number; g: number; b: number };
  skyColor: string;
  starVisibility: number;
}

export interface EnvironmentEffect {
  id: string;
  type: 'leaves' | 'dust' | 'fireflies' | 'butterflies' | 'birds' | 'fish' | 'bubbles';
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  rotation: number;
}

const WEATHER_CONFIGS: Record<WeatherType, WeatherConfig> = {
  clear: {
    type: 'clear',
    intensity: 0,
    windDirection: 0,
    windSpeed: 0.5,
    particleCount: 0,
    particleSpeed: 0,
    particleSize: 0,
    color: '#ffffff',
    opacity: 0,
    lightModifier: 1,
    fogDensity: 0
  },
  cloudy: {
    type: 'cloudy',
    intensity: 0.3,
    windDirection: 45,
    windSpeed: 1,
    particleCount: 0,
    particleSpeed: 0,
    particleSize: 0,
    color: '#888888',
    opacity: 0.3,
    lightModifier: 0.8,
    fogDensity: 0.1
  },
  rain: {
    type: 'rain',
    intensity: 0.7,
    windDirection: 30,
    windSpeed: 2,
    particleCount: 200,
    particleSpeed: 15,
    particleSize: 2,
    color: '#4488ff',
    opacity: 0.5,
    ambientSound: 'rain',
    lightModifier: 0.6,
    fogDensity: 0.2
  },
  storm: {
    type: 'storm',
    intensity: 1,
    windDirection: 60,
    windSpeed: 5,
    particleCount: 500,
    particleSpeed: 25,
    particleSize: 3,
    color: '#2244aa',
    opacity: 0.7,
    ambientSound: 'storm',
    lightModifier: 0.4,
    fogDensity: 0.4
  },
  snow: {
    type: 'snow',
    intensity: 0.5,
    windDirection: 0,
    windSpeed: 0.5,
    particleCount: 150,
    particleSpeed: 2,
    particleSize: 4,
    color: '#ffffff',
    opacity: 0.8,
    ambientSound: 'wind',
    lightModifier: 0.9,
    fogDensity: 0.3
  },
  fog: {
    type: 'fog',
    intensity: 0.8,
    windDirection: 0,
    windSpeed: 0.2,
    particleCount: 50,
    particleSpeed: 0.5,
    particleSize: 100,
    color: '#cccccc',
    opacity: 0.6,
    lightModifier: 0.7,
    fogDensity: 0.8
  },
  sandstorm: {
    type: 'sandstorm',
    intensity: 0.9,
    windDirection: 90,
    windSpeed: 8,
    particleCount: 300,
    particleSpeed: 20,
    particleSize: 3,
    color: '#ddaa44',
    opacity: 0.6,
    ambientSound: 'wind',
    lightModifier: 0.5,
    fogDensity: 0.5
  },
  aurora: {
    type: 'aurora',
    intensity: 0.6,
    windDirection: 0,
    windSpeed: 0.1,
    particleCount: 100,
    particleSpeed: 0.5,
    particleSize: 20,
    color: '#44ff88',
    opacity: 0.4,
    lightModifier: 0.3,
    fogDensity: 0
  }
};

const TIME_PHASES: Record<TimeOfDay['phase'], { startHour: number; endHour: number; skyColors: string[]; ambientLight: number[] }> = {
  dawn: { startHour: 5, endHour: 7, skyColors: ['#1a1a3e', '#4a3a6e', '#8a5a7e'], ambientLight: [0.3, 0.3, 0.5] },
  morning: { startHour: 7, endHour: 10, skyColors: ['#4a6a9e', '#6a8abe', '#8aaade'], ambientLight: [0.7, 0.7, 0.8] },
  noon: { startHour: 10, endHour: 14, skyColors: ['#5a9ade', '#7abaff', '#9adaff'], ambientLight: [1, 1, 1] },
  afternoon: { startHour: 14, endHour: 17, skyColors: ['#7abaff', '#9adaff', '#8a9ade'], ambientLight: [0.9, 0.85, 0.8] },
  dusk: { startHour: 17, endHour: 19, skyColors: ['#8a5a7e', '#aa4a5e', '#6a2a3e'], ambientLight: [0.6, 0.4, 0.4] },
  evening: { startHour: 19, endHour: 21, skyColors: ['#3a2a4e', '#2a1a3e', '#1a1a2e'], ambientLight: [0.3, 0.3, 0.4] },
  night: { startHour: 21, endHour: 24, skyColors: ['#0a0a1e', '#0a0a2e', '#0a0a1e'], ambientLight: [0.1, 0.1, 0.2] },
  midnight: { startHour: 0, endHour: 5, skyColors: ['#050510', '#0a0a1e', '#050510'], ambientLight: [0.05, 0.05, 0.1] }
};

export class WeatherSystem {
  private currentWeather: WeatherType = 'clear';
  private weatherIntensity: number = 0;
  private targetWeather: WeatherType = 'clear';
  private transitionProgress: number = 1;
  private gameTime: number = 12;
  private timeSpeed: number = 1;
  private particles: { x: number; y: number; vx: number; vy: number; size: number; alpha: number }[] = [];
  private environmentEffects: EnvironmentEffect[] = [];
  private listeners: Set<() => void> = new Set();
  private lastUpdate: number = Date.now();

  subscribe(listener: () => void) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify() {
    this.listeners.forEach(l => l());
  }

  setWeather(type: WeatherType, intensity?: number) {
    this.targetWeather = type;
    this.transitionProgress = 0;
    if (intensity !== undefined) {
      this.weatherIntensity = intensity;
    }
    this.initParticles();
    this.notify();
  }

  setTime(hour: number) {
    this.gameTime = Math.max(0, Math.min(24, hour));
    this.notify();
  }

  setTimeSpeed(speed: number) {
    this.timeSpeed = speed;
  }

  private initParticles() {
    const config = WEATHER_CONFIGS[this.targetWeather];
    this.particles = [];
    for (let i = 0; i < config.particleCount; i++) {
      this.particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: 0,
        vy: 0,
        size: config.particleSize * (0.5 + Math.random()),
        alpha: 0.3 + Math.random() * 0.7
      });
    }
  }

  private getPhase(hour: number): TimeOfDay['phase'] {
    for (const [phase, config] of Object.entries(TIME_PHASES)) {
      if (hour >= config.startHour && hour < config.endHour) {
        return phase as TimeOfDay['phase'];
      }
    }
    return 'midnight';
  }

  getTimeOfDay(): TimeOfDay {
    const hour = this.gameTime % 24;
    const phase = this.getPhase(hour);
    const phaseConfig = TIME_PHASES[phase];
    
    const progress = (hour - phaseConfig.startHour) / (phaseConfig.endHour - phaseConfig.startHour);
    const colorIndex = Math.min(Math.floor(progress * phaseConfig.skyColors.length), phaseConfig.skyColors.length - 1);
    
    const sunAngle = ((hour - 6) / 12) * Math.PI;
    const sunX = Math.cos(sunAngle) * 50;
    const sunY = Math.sin(sunAngle) * 50;
    
    return {
      hour,
      phase,
      sunPosition: { x: sunX, y: sunY },
      ambientLight: {
        r: phaseConfig.ambientLight[0],
        g: phaseConfig.ambientLight[1],
        b: phaseConfig.ambientLight[2]
      },
      skyColor: phaseConfig.skyColors[colorIndex],
      starVisibility: hour >= 19 || hour < 5 ? 1 : hour >= 17 ? (hour - 17) / 2 : 0
    };
  }

  getWeather(): WeatherConfig {
    const current = WEATHER_CONFIGS[this.currentWeather];
    const target = WEATHER_CONFIGS[this.targetWeather];
    
    if (this.transitionProgress >= 1) {
      return { ...target, intensity: this.weatherIntensity || target.intensity };
    }
    
    const t = this.transitionProgress;
    return {
      type: this.targetWeather,
      intensity: current.intensity + (target.intensity - current.intensity) * t,
      windDirection: current.windDirection + (target.windDirection - current.windDirection) * t,
      windSpeed: current.windSpeed + (target.windSpeed - current.windSpeed) * t,
      particleCount: target.particleCount,
      particleSpeed: current.particleSpeed + (target.particleSpeed - current.particleSpeed) * t,
      particleSize: current.particleSize + (target.particleSize - current.particleSize) * t,
      color: target.color,
      opacity: current.opacity + (target.opacity - current.opacity) * t,
      lightModifier: current.lightModifier + (target.lightModifier - current.lightModifier) * t,
      fogDensity: current.fogDensity + (target.fogDensity - current.fogDensity) * t
    };
  }

  getParticles() {
    return this.particles;
  }

  getEnvironmentEffects() {
    return this.environmentEffects;
  }

  addEnvironmentEffect(effect: Omit<EnvironmentEffect, 'id'>) {
    this.environmentEffects.push({
      ...effect,
      id: `env_${Date.now()}_${Math.random()}`
    });
    this.notify();
  }

  update(_deltaTime: number = 16) {
    const now = Date.now();
    const dt = now - this.lastUpdate;
    this.lastUpdate = now;

    this.gameTime += (dt / 1000) * this.timeSpeed * 0.01;
    if (this.gameTime >= 24) this.gameTime -= 24;

    if (this.transitionProgress < 1) {
      this.transitionProgress += dt / 5000;
      if (this.transitionProgress >= 1) {
        this.transitionProgress = 1;
        this.currentWeather = this.targetWeather;
      }
    }

    const weather = this.getWeather();
    const windX = Math.cos(weather.windDirection * Math.PI / 180) * weather.windSpeed;
    const windY = Math.sin(weather.windDirection * Math.PI / 180) * weather.windSpeed;

    this.particles.forEach(p => {
      switch (this.targetWeather) {
        case 'rain':
        case 'storm':
          p.x += windX * 2;
          p.y += weather.particleSpeed;
          break;
        case 'snow':
          p.x += windX + Math.sin(p.y * 0.01) * 0.5;
          p.y += weather.particleSpeed * 0.5;
          break;
        case 'sandstorm':
          p.x += weather.particleSpeed;
          p.y += Math.sin(p.x * 0.01) * 0.5;
          break;
        default:
          p.x += windX * 0.1;
          p.y += windY * 0.1;
      }

      if (p.y > window.innerHeight + 10) {
        p.y = -10;
        p.x = Math.random() * window.innerWidth;
      }
      if (p.x > window.innerWidth + 10) p.x = -10;
      if (p.x < -10) p.x = window.innerWidth + 10;
    });

    this.environmentEffects = this.environmentEffects.filter(e => {
      e.x += e.vx;
      e.y += e.vy;
      e.rotation += 0.02;
      return e.x > -50 && e.x < window.innerWidth + 50 && e.y > -50 && e.y < window.innerHeight + 50;
    });

    this.notify();
  }

  getZoneWeather(zoneType: string): WeatherType {
    const zoneWeathers: Record<string, WeatherType[]> = {
      forest: ['clear', 'cloudy', 'rain', 'fog'],
      desert: ['clear', 'sandstorm', 'clear'],
      snow: ['snow', 'cloudy', 'snow'],
      mountain: ['clear', 'cloudy', 'storm', 'snow'],
      ocean: ['clear', 'cloudy', 'rain', 'storm'],
      cave: ['fog', 'clear'],
      dungeon: ['fog', 'clear'],
      sky: ['clear', 'aurora', 'cloudy']
    };
    
    const weathers = zoneWeathers[zoneType] || ['clear', 'cloudy'];
    return weathers[Math.floor(Math.random() * weathers.length)];
  }
}

export const weatherSystem = new WeatherSystem();
