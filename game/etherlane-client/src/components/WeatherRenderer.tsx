import { useEffect, useRef, useState } from 'react';
import { weatherSystem, WeatherType, TimeOfDay } from '../WeatherSystem';

export function WeatherRenderer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const [weather, setWeather] = useState(weatherSystem.getWeather());
  const [_timeOfDay, setTimeOfDay] = useState(weatherSystem.getTimeOfDay());
  const [particles, setParticles] = useState(weatherSystem.getParticles());

  useEffect(() => {
    const unsubscribe = weatherSystem.subscribe(() => {
      setWeather(weatherSystem.getWeather());
      setTimeOfDay(weatherSystem.getTimeOfDay());
      setParticles([...weatherSystem.getParticles()]);
    });

    const interval = setInterval(() => {
      weatherSystem.update();
    }, 16);

    return () => {
      unsubscribe();
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (weather.type === 'rain' || weather.type === 'storm') {
        ctx.strokeStyle = weather.color;
        ctx.lineWidth = weather.particleSize;
        ctx.globalAlpha = weather.opacity;
        
        particles.forEach(p => {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + weather.windSpeed * 2, p.y + weather.particleSpeed);
          ctx.stroke();
        });
      }

      if (weather.type === 'snow') {
        ctx.fillStyle = weather.color;
        ctx.globalAlpha = weather.opacity;
        
        particles.forEach(p => {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      if (weather.type === 'fog') {
        particles.forEach(p => {
          const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
          gradient.addColorStop(0, `${weather.color}40`);
          gradient.addColorStop(1, 'transparent');
          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      if (weather.type === 'sandstorm') {
        ctx.fillStyle = weather.color;
        ctx.globalAlpha = weather.opacity * 0.5;
        
        particles.forEach(p => {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.5, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      if (weather.type === 'aurora') {
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height * 0.3);
        gradient.addColorStop(0, 'transparent');
        gradient.addColorStop(0.3, '#44ff8840');
        gradient.addColorStop(0.5, '#88ffaa60');
        gradient.addColorStop(0.7, '#44ff8840');
        gradient.addColorStop(1, 'transparent');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height * 0.4);
      }

      ctx.globalAlpha = 1;
      animationRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [weather, particles]);

  return (
    <canvas
      ref={canvasRef}
      width={window.innerWidth}
      height={window.innerHeight}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 50
      }}
    />
  );
}

export function SkyBackground() {
  const [timeOfDay, setTimeOfDay] = useState(weatherSystem.getTimeOfDay());

  useEffect(() => {
    const unsubscribe = weatherSystem.subscribe(() => {
      setTimeOfDay(weatherSystem.getTimeOfDay());
    });

    const interval = setInterval(() => {
      setTimeOfDay(weatherSystem.getTimeOfDay());
    }, 100);

    return () => {
      unsubscribe();
      clearInterval(interval);
    };
  }, []);

  const getGradientColors = () => {
    const phase = timeOfDay.phase;
    switch (phase) {
      case 'dawn':
        return ['#1a1a3e', '#4a3a6e', '#8a5a7e', '#1a1a3e'];
      case 'morning':
        return ['#3a5a8e', '#5a7aae', '#7a9ace', '#5a7aae'];
      case 'noon':
        return ['#4a8ade', '#6aaaff', '#8acaff', '#6aaaff'];
      case 'afternoon':
        return ['#5a7aae', '#7a9ace', '#9abade', '#7a9ace'];
      case 'dusk':
        return ['#6a3a5e', '#aa4a5e', '#ca6a4e', '#6a3a5e'];
      case 'evening':
        return ['#2a1a3e', '#3a2a4e', '#4a3a5e', '#2a1a3e'];
      case 'night':
        return ['#050510', '#0a0a1e', '#0a0a2e', '#050510'];
      case 'midnight':
        return ['#020208', '#050510', '#080818', '#050510'];
      default:
        return ['#0a0a1e', '#1a1a3e', '#2a2a4e', '#1a1a3e'];
    }
  };

  const colors = getGradientColors();

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: `linear-gradient(180deg, ${colors[0]} 0%, ${colors[1]} 33%, ${colors[2]} 66%, ${colors[3]} 100%)`,
        transition: 'background 2s ease',
        zIndex: -1
      }}
    >
      {timeOfDay.starVisibility > 0 && (
        <StarsOverlay opacity={timeOfDay.starVisibility} />
      )}
      
      {timeOfDay.phase !== 'night' && timeOfDay.phase !== 'midnight' && (
        <SunMoon timeOfDay={timeOfDay} />
      )}
    </div>
  );
}

function StarsOverlay({ opacity }: { opacity: number }) {
  const stars = useRef<Array<{ x: number; y: number; size: number; twinkle: number }>>([]);
  
  useEffect(() => {
    stars.current = Array.from({ length: 200 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 60,
      size: Math.random() * 2 + 1,
      twinkle: Math.random() * 2
    }));
  }, []);

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '60%',
        opacity
      }}
    >
      {stars.current.map((star, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
            backgroundColor: '#ffffff',
            borderRadius: '50%',
            animation: `twinkle ${1 + star.twinkle}s ease-in-out infinite`,
            animationDelay: `${star.twinkle}s`
          }}
        />
      ))}
      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  );
}

function SunMoon({ timeOfDay }: { timeOfDay: TimeOfDay }) {
  const isNight = timeOfDay.phase === 'night' || timeOfDay.phase === 'midnight';
  const sunX = 50 + timeOfDay.sunPosition.x;
  const sunY = 30 - timeOfDay.sunPosition.y;

  return (
    <div
      style={{
        position: 'absolute',
        left: `${sunX}%`,
        top: `${Math.max(5, sunY)}%`,
        transform: 'translate(-50%, -50%)',
        transition: 'all 2s ease'
      }}
    >
      <div
        style={{
          width: 60,
          height: 60,
          borderRadius: '50%',
          background: isNight 
            ? 'radial-gradient(circle, #dddddd 0%, #aaaaaa 50%, #888888 100%)'
            : 'radial-gradient(circle, #ffff00 0%, #ffaa00 50%, #ff8800 100%)',
          boxShadow: isNight
            ? '0 0 30px rgba(200, 200, 200, 0.5)'
            : '0 0 60px rgba(255, 200, 0, 0.8), 0 0 100px rgba(255, 150, 0, 0.4)',
          animation: isNight ? 'moonGlow 3s ease-in-out infinite' : 'sunGlow 2s ease-in-out infinite'
        }}
      />
      <style>{`
        @keyframes sunGlow {
          0%, 100% { box-shadow: 0 0 60px rgba(255, 200, 0, 0.8), 0 0 100px rgba(255, 150, 0, 0.4); }
          50% { box-shadow: 0 0 80px rgba(255, 200, 0, 1), 0 0 120px rgba(255, 150, 0, 0.6); }
        }
        @keyframes moonGlow {
          0%, 100% { box-shadow: 0 0 30px rgba(200, 200, 200, 0.5); }
          50% { box-shadow: 0 0 50px rgba(200, 200, 200, 0.7); }
        }
      `}</style>
    </div>
  );
}

export function EnvironmentEffects() {
  const [effects, setEffects] = useState(weatherSystem.getEnvironmentEffects());

  useEffect(() => {
    const unsubscribe = weatherSystem.subscribe(() => {
      setEffects([...weatherSystem.getEnvironmentEffects()]);
    });

    const interval = setInterval(() => {
      if (Math.random() < 0.02) {
        const types = ['leaves', 'fireflies', 'butterflies', 'birds'] as const;
        const type = types[Math.floor(Math.random() * types.length)];
        
        weatherSystem.addEnvironmentEffect({
          type,
          x: Math.random() < 0.5 ? -20 : window.innerWidth + 20,
          y: Math.random() * window.innerHeight,
          vx: (Math.random() - 0.5) * 2,
          vy: (Math.random() - 0.5) * 2,
          size: 10 + Math.random() * 10,
          color: type === 'fireflies' ? '#ffff44' : '#88ff88',
          alpha: 0.8,
          rotation: 0
        });
      }
    }, 100);

    return () => {
      unsubscribe();
      clearInterval(interval);
    };
  }, []);

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 60 }}>
      {effects.map(effect => (
        <div
          key={effect.id}
          style={{
            position: 'absolute',
            left: effect.x,
            top: effect.y,
            fontSize: effect.size,
            opacity: effect.alpha,
            transform: `rotate(${effect.rotation}rad)`,
            transition: 'transform 0.1s linear'
          }}
        >
          {effect.type === 'leaves' && '🍂'}
          {effect.type === 'fireflies' && '✨'}
          {effect.type === 'butterflies' && '🦋'}
          {effect.type === 'birds' && '🐦'}
          {effect.type === 'fish' && '🐟'}
          {effect.type === 'bubbles' && '🫧'}
        </div>
      ))}
    </div>
  );
}

export function WeatherControl() {
  const weatherTypes: WeatherType[] = ['clear', 'cloudy', 'rain', 'storm', 'snow', 'fog', 'sandstorm', 'aurora'];
  const [currentWeather, setCurrentWeather] = useState<WeatherType>('clear');

  const handleWeatherChange = (type: WeatherType) => {
    weatherSystem.setWeather(type);
    setCurrentWeather(type);
  };

  return (
    <div className="bg-gray-800/80 rounded-lg p-3 border border-gray-700">
      <h3 className="text-sm font-bold text-gray-300 mb-2">天气控制</h3>
      <div className="grid grid-cols-4 gap-1">
        {weatherTypes.map(type => (
          <button
            key={type}
            className={`text-xs py-1 px-2 rounded ${
              currentWeather === type 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
            onClick={() => handleWeatherChange(type)}
          >
            {type === 'clear' && '☀️ 晴'}
            {type === 'cloudy' && '☁️ 阴'}
            {type === 'rain' && '🌧️ 雨'}
            {type === 'storm' && '⛈️ 暴'}
            {type === 'snow' && '❄️ 雪'}
            {type === 'fog' && '🌫️ 雾'}
            {type === 'sandstorm' && '🏜️ 沙'}
            {type === 'aurora' && '🌌 极光'}
          </button>
        ))}
      </div>
      <div className="mt-2">
        <label className="text-xs text-gray-400">时间速度</label>
        <input
          type="range"
          min="0.1"
          max="10"
          step="0.1"
          defaultValue="1"
          onChange={(e) => weatherSystem.setTimeSpeed(parseFloat(e.target.value))}
          className="w-full"
        />
      </div>
    </div>
  );
}
