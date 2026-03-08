import { useState, useEffect, useRef, useCallback } from 'react';

export function useAnimationState<T extends string>(
  initialState: T,
  transitions: Record<T, { next: T; duration: number }>
) {
  const [state, setState] = useState(initialState);
  const [isAnimating, setIsAnimating] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout>();

  const transition = useCallback((nextState?: T) => {
    const config = transitions[state];
    const targetState = nextState || config.next;
    
    setIsAnimating(true);
    
    timeoutRef.current = setTimeout(() => {
      setState(targetState);
      setIsAnimating(false);
    }, config.duration);
  }, [state, transitions]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return { state, isAnimating, transition };
}

export function usePulse(interval: number = 1000) {
  const [isPulsing, setIsPulsing] = useState(false);

  useEffect(() => {
    const pulseInterval = setInterval(() => {
      setIsPulsing(true);
      setTimeout(() => setIsPulsing(false), 200);
    }, interval);

    return () => clearInterval(pulseInterval);
  }, [interval]);

  return isPulsing;
}

export function useShake(trigger: boolean, intensity: number = 5) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (trigger) {
      const shake = () => {
        setOffset({
          x: (Math.random() - 0.5) * intensity * 2,
          y: (Math.random() - 0.5) * intensity * 2
        });
      };

      const interval = setInterval(shake, 50);
      const timeout = setTimeout(() => {
        clearInterval(interval);
        setOffset({ x: 0, y: 0 });
      }, 300);

      return () => {
        clearInterval(interval);
        clearTimeout(timeout);
      };
    }
  }, [trigger, intensity]);

  return offset;
}

export function useFloatingAnimation(speed: number = 2, amplitude: number = 10) {
  const [offset, setOffset] = useState(0);
  const startTimeRef = useRef(Date.now());

  useEffect(() => {
    const animate = () => {
      const elapsed = (Date.now() - startTimeRef.current) / 1000;
      setOffset(Math.sin(elapsed * speed) * amplitude);
    };

    const interval = setInterval(animate, 16);
    return () => clearInterval(interval);
  }, [speed, amplitude]);

  return offset;
}

export function AnimatedButton({
  children,
  onClick,
  className = '',
  disabled = false,
  variant = 'default'
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  variant?: 'default' | 'primary' | 'danger' | 'success';
}) {
  const [isPressed, setIsPressed] = useState(false);
  const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number }>>([]);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    setRipples(prev => [...prev, { id: Date.now(), x, y }]);
    onClick?.();
  };

  useEffect(() => {
    if (ripples.length > 0) {
      const timeout = setTimeout(() => {
        setRipples(prev => prev.slice(1));
      }, 600);
      return () => clearTimeout(timeout);
    }
  }, [ripples]);

  const variantStyles: Record<string, string> = {
    default: 'bg-gray-700 hover:bg-gray-600 text-white',
    primary: 'bg-blue-600 hover:bg-blue-500 text-white',
    danger: 'bg-red-600 hover:bg-red-500 text-white',
    success: 'bg-green-600 hover:bg-green-500 text-white'
  };

  return (
    <button
      className={`relative overflow-hidden px-4 py-2 rounded transition-all duration-150 
        ${variantStyles[variant]} 
        ${isPressed ? 'scale-95' : 'scale-100'} 
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${className}`}
      onClick={handleClick}
      disabled={disabled}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      onMouseLeave={() => setIsPressed(false)}
    >
      {children}
      {ripples.map(ripple => (
        <span
          key={ripple.id}
          className="absolute rounded-full bg-white/30 animate-ripple"
          style={{
            left: ripple.x - 10,
            top: ripple.y - 10,
            width: 20,
            height: 20
          }}
        />
      ))}
      <style>{`
        @keyframes ripple {
          0% { transform: scale(0); opacity: 1; }
          100% { transform: scale(4); opacity: 0; }
        }
        .animate-ripple {
          animation: ripple 0.6s ease-out forwards;
        }
      `}</style>
    </button>
  );
}

export function AnimatedProgress({
  value,
  max = 100,
  color = '#4a9eff',
  height = 8,
  showLabel = false,
  animated = true
}: {
  value: number;
  max?: number;
  color?: string;
  height?: number;
  showLabel?: boolean;
  animated?: boolean;
}) {
  const [displayValue, setDisplayValue] = useState(0);
  const percentage = Math.min((value / max) * 100, 100);

  useEffect(() => {
    if (animated) {
      const startTime = Date.now();
      const startValue = displayValue;
      const targetValue = percentage;
      const duration = 500;

      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        
        setDisplayValue(startValue + (targetValue - startValue) * eased);

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      requestAnimationFrame(animate);
    } else {
      setDisplayValue(percentage);
    }
  }, [percentage, animated]);

  return (
    <div className="relative w-full">
      <div 
        className="w-full bg-gray-800 rounded overflow-hidden"
        style={{ height }}
      >
        <div
          className="h-full rounded transition-all duration-300"
          style={{
            width: `${displayValue}%`,
            background: `linear-gradient(90deg, ${color}cc, ${color})`,
            boxShadow: `0 0 10px ${color}80`
          }}
        >
          <div 
            className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent"
            style={{ animation: animated ? 'shimmer 2s infinite' : 'none' }}
          />
        </div>
      </div>
      {showLabel && (
        <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white drop-shadow">
          {Math.round(displayValue)}%
        </div>
      )}
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
}

export function AnimatedCounter({
  value,
  duration = 1000,
  formatter = (n: number) => n.toLocaleString()
}: {
  value: number;
  duration?: number;
  formatter?: (n: number) => string;
}) {
  const [displayValue, setDisplayValue] = useState(0);
  const prevValueRef = useRef(0);

  useEffect(() => {
    const startValue = prevValueRef.current;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      
      const currentValue = startValue + (value - startValue) * eased;
      setDisplayValue(Math.round(currentValue));

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        prevValueRef.current = value;
      }
    };

    requestAnimationFrame(animate);
  }, [value, duration]);

  return <span>{formatter(displayValue)}</span>;
}

export function NotificationToast({
  message,
  type = 'info',
  duration = 3000,
  onClose
}: {
  message: string;
  type?: 'info' | 'success' | 'warning' | 'error';
  duration?: number;
  onClose?: () => void;
}) {
  const [isVisible, setIsVisible] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    
    const timeout = setTimeout(() => {
      setIsLeaving(true);
      if (onClose) setTimeout(onClose, 300);
    }, duration);

    return () => clearTimeout(timeout);
  }, [duration, onClose]);

  const typeStyles: Record<string, { bg: string; border: string; icon: string }> = {
    info: { bg: 'bg-blue-900/80', border: 'border-blue-500', icon: 'ℹ️' },
    success: { bg: 'bg-green-900/80', border: 'border-green-500', icon: '✅' },
    warning: { bg: 'bg-yellow-900/80', border: 'border-yellow-500', icon: '⚠️' },
    error: { bg: 'bg-red-900/80', border: 'border-red-500', icon: '❌' }
  };

  const style = typeStyles[type];

  return (
    <div
      className={`fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-lg border ${style.bg} ${style.border}
        transition-all duration-300 transform
        ${isVisible && !isLeaving ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}
    >
      <span>{style.icon}</span>
      <span className="text-white">{message}</span>
      <button 
        className="ml-2 text-white/60 hover:text-white"
        onClick={() => {
          setIsLeaving(true);
          if (onClose) setTimeout(onClose, 300);
        }}
      >
        ✕
      </button>
    </div>
  );
}

export function Tooltip({
  children,
  content,
  position = 'top'
}: {
  children: React.ReactNode;
  content: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
}) {
  const [isVisible, setIsVisible] = useState(false);

  const positionStyles: Record<string, string> = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 -translate-y-1/2 ml-2'
  };

  return (
    <div 
      className="relative inline-block"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      {children}
      {isVisible && (
        <div
          className={`absolute ${positionStyles[position]} px-2 py-1 bg-gray-900 text-white text-xs rounded 
            whitespace-nowrap z-50 animate-fadeIn`}
        >
          {content}
          <style>{`
            @keyframes fadeIn {
              0% { opacity: 0; transform: scale(0.9); }
              100% { opacity: 1; transform: scale(1); }
            }
            .animate-fadeIn {
              animation: fadeIn 0.15s ease-out;
            }
          `}</style>
        </div>
      )}
    </div>
  );
}

export function LoadingSpinner({ size = 24, color = '#8ac4ff' }: { size?: number; color?: string }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        border: `3px solid ${color}40`,
        borderTopColor: color,
        borderRadius: '50%',
        animation: 'spin 1s linear infinite'
      }}
    >
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export function SkeletonLoader({ width, height, rounded = false }: { width: number | string; height: number; rounded?: boolean }) {
  return (
    <div
      style={{ width, height }}
      className={`bg-gray-700 animate-pulse ${rounded ? 'rounded-full' : 'rounded'}`}
    />
  );
}

export function HoverCard({
  children,
  cardContent,
  delay = 200
}: {
  children: React.ReactNode;
  cardContent: React.ReactNode;
  delay?: number;
}) {
  const [isVisible, setIsVisible] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout>();

  const handleMouseEnter = () => {
    timeoutRef.current = setTimeout(() => {
      setIsVisible(true);
    }, delay);
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsVisible(false);
  };

  return (
    <div 
      className="relative inline-block"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}
      {isVisible && (
        <div
          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 p-3 bg-gray-800 border border-gray-600 
            rounded-lg shadow-xl z-50 min-w-48 animate-fadeIn"
        >
          {cardContent}
          <style>{`
            @keyframes fadeIn {
              0% { opacity: 0; transform: translateY(5px); }
              100% { opacity: 1; transform: translateY(0); }
            }
            .animate-fadeIn {
              animation: fadeIn 0.2s ease-out;
            }
          `}</style>
        </div>
      )}
    </div>
  );
}
