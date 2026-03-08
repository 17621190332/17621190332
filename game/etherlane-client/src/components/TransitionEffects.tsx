import { useEffect, useRef, useState, useCallback } from 'react';

export type TransitionType = 'fade' | 'slide_left' | 'slide_right' | 'slide_up' | 'slide_down' | 'zoom_in' | 'zoom_out' | 'dissolve' | 'wipe' | 'curtain';

interface SceneTransitionProps {
  isActive: boolean;
  type?: TransitionType;
  duration?: number;
  onTransitionEnd?: () => void;
}

export function SceneTransition({ 
  isActive, 
  type = 'fade', 
  duration = 500,
  onTransitionEnd 
}: SceneTransitionProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const animationRef = useRef<number>();

  useEffect(() => {
    if (isActive) {
      setVisible(true);
      const startTime = Date.now();
      
      const animate = () => {
        const elapsed = Date.now() - startTime;
        const p = Math.min(elapsed / duration, 1);
        setProgress(p);
        
        if (p < 1) {
          animationRef.current = requestAnimationFrame(animate);
        } else {
          setTimeout(() => {
            onTransitionEnd?.();
          }, 100);
        }
      };
      
      animationRef.current = requestAnimationFrame(animate);
    } else {
      setProgress(0);
      setTimeout(() => setVisible(false), duration);
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isActive, duration, onTransitionEnd]);

  if (!visible) return null;

  const getTransitionStyle = (): React.CSSProperties => {
    const baseStyle: React.CSSProperties = {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 10000,
      pointerEvents: 'none'
    };

    switch (type) {
      case 'fade':
        return { ...baseStyle, backgroundColor: '#000000', opacity: progress };
      case 'slide_left':
        return { 
          ...baseStyle, 
          backgroundColor: '#0a0a1a',
          transform: `translateX(${-100 + progress * 100}%)` 
        };
      case 'slide_right':
        return { 
          ...baseStyle, 
          backgroundColor: '#0a0a1a',
          transform: `translateX(${100 - progress * 100}%)` 
        };
      case 'slide_up':
        return { 
          ...baseStyle, 
          backgroundColor: '#0a0a1a',
          transform: `translateY(${-100 + progress * 100}%)` 
        };
      case 'slide_down':
        return { 
          ...baseStyle, 
          backgroundColor: '#0a0a1a',
          transform: `translateY(${100 - progress * 100}%)` 
        };
      case 'zoom_in':
        return { 
          ...baseStyle, 
          backgroundColor: '#0a0a1a',
          transform: `scale(${progress})`,
          opacity: progress 
        };
      case 'zoom_out':
        return { 
          ...baseStyle, 
          backgroundColor: '#0a0a1a',
          transform: `scale(${2 - progress})`,
          opacity: progress 
        };
      case 'dissolve':
        return { 
          ...baseStyle, 
          background: `radial-gradient(circle at center, transparent ${progress * 50}%, #000000 ${progress * 100}%)` 
        };
      case 'wipe':
        return { 
          ...baseStyle, 
          background: `linear-gradient(90deg, #000000 ${progress * 100}%, transparent ${progress * 100}%)` 
        };
      case 'curtain':
        return { 
          ...baseStyle, 
          background: `linear-gradient(90deg, 
            #000000 ${progress * 50}%, 
            transparent ${progress * 50}%, 
            transparent ${100 - progress * 50}%, 
            #000000 ${100 - progress * 50}%)` 
        };
      default:
        return { ...baseStyle, backgroundColor: '#000000', opacity: progress };
    }
  };

  return <div style={getTransitionStyle()} />;
}

export function useSceneTransition() {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionType, setTransitionType] = useState<TransitionType>('fade');

  const startTransition = useCallback((type: TransitionType = 'fade', callback?: () => void) => {
    setTransitionType(type);
    setIsTransitioning(true);
    
    setTimeout(() => {
      callback?.();
      setIsTransitioning(false);
    }, 600);
  }, []);

  return { isTransitioning, transitionType, startTransition };
}

export function PageTransition({ children, transitionKey }: { children: React.ReactNode; transitionKey: string }) {
  const [displayChildren, setDisplayChildren] = useState(children);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const prevKeyRef = useRef(transitionKey);

  useEffect(() => {
    if (transitionKey !== prevKeyRef.current) {
      setIsTransitioning(true);
      
      setTimeout(() => {
        setDisplayChildren(children);
        setIsTransitioning(false);
        prevKeyRef.current = transitionKey;
      }, 300);
    }
  }, [children, transitionKey]);

  return (
    <div style={{ 
      position: 'relative', 
      width: '100%', 
      height: '100%',
      opacity: isTransitioning ? 0 : 1,
      transform: isTransitioning ? 'scale(0.98)' : 'scale(1)',
      transition: 'opacity 0.3s ease, transform 0.3s ease'
    }}>
      {displayChildren}
    </div>
  );
}

export function FadeIn({ 
  children, 
  delay = 0, 
  duration = 300 
}: { 
  children: React.ReactNode; 
  delay?: number; 
  duration?: number;
}) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div style={{
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
      transition: `opacity ${duration}ms ease, transform ${duration}ms ease`
    }}>
      {children}
    </div>
  );
}

export function SlideIn({ 
  children, 
  direction = 'up',
  delay = 0, 
  duration = 300 
}: { 
  children: React.ReactNode; 
  direction?: 'up' | 'down' | 'left' | 'right';
  delay?: number; 
  duration?: number;
}) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  const getTransform = () => {
    if (isVisible) return 'translate(0, 0)';
    switch (direction) {
      case 'up': return 'translateY(30px)';
      case 'down': return 'translateY(-30px)';
      case 'left': return 'translateX(30px)';
      case 'right': return 'translateX(-30px)';
      default: return 'translate(0, 0)';
    }
  };

  return (
    <div style={{
      opacity: isVisible ? 1 : 0,
      transform: getTransform(),
      transition: `opacity ${duration}ms ease, transform ${duration}ms ease`
    }}>
      {children}
    </div>
  );
}

export function ScaleIn({ 
  children, 
  delay = 0, 
  duration = 300 
}: { 
  children: React.ReactNode; 
  delay?: number; 
  duration?: number;
}) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div style={{
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'scale(1)' : 'scale(0.8)',
      transition: `opacity ${duration}ms ease, transform ${duration}ms ease`
    }}>
      {children}
    </div>
  );
}

export function AnimatedNumber({ 
  value, 
  duration = 1000,
  formatter = (n: number) => n.toString()
}: { 
  value: number; 
  duration?: number;
  formatter?: (n: number) => string;
}) {
  const [displayValue, setDisplayValue] = useState(value);
  const prevValueRef = useRef(value);

  useEffect(() => {
    const startValue = prevValueRef.current;
    const endValue = value;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      
      const currentValue = startValue + (endValue - startValue) * easeProgress;
      setDisplayValue(Math.round(currentValue));

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        prevValueRef.current = endValue;
      }
    };

    requestAnimationFrame(animate);
  }, [value, duration]);

  return <span>{formatter(displayValue)}</span>;
}

export function GlowingText({ 
  children, 
  color = '#8ac4ff',
  intensity = 1
}: { 
  children: React.ReactNode; 
  color?: string;
  intensity?: number;
}) {
  return (
    <span style={{
      color,
      textShadow: `0 0 ${10 * intensity}px ${color}, 0 0 ${20 * intensity}px ${color}, 0 0 ${30 * intensity}px ${color}`,
      animation: 'glow 2s ease-in-out infinite alternate'
    }}>
      {children}
      <style>{`
        @keyframes glow {
          0% { filter: brightness(1); }
          100% { filter: brightness(1.3); }
        }
      `}</style>
    </span>
  );
}

export function TypewriterText({ 
  text, 
  speed = 50,
  onComplete
}: { 
  text: string; 
  speed?: number;
  onComplete?: () => void;
}) {
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timer = setTimeout(() => {
        setDisplayedText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, speed);
      return () => clearTimeout(timer);
    } else if (onComplete) {
      onComplete();
    }
  }, [currentIndex, text, speed, onComplete]);

  useEffect(() => {
    setDisplayedText('');
    setCurrentIndex(0);
  }, [text]);

  return (
    <span>
      {displayedText}
      {currentIndex < text.length && <span className="animate-pulse">|</span>}
    </span>
  );
}

export function ShimmerEffect({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ position: 'relative', overflow: 'hidden' }}>
      {children}
      <div 
        style={{
          position: 'absolute',
          top: 0,
          left: '-100%',
          width: '100%',
          height: '100%',
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)',
          animation: 'shimmer 2s infinite'
        }}
      />
      <style>{`
        @keyframes shimmer {
          0% { left: -100%; }
          100% { left: 100%; }
        }
      `}</style>
    </div>
  );
}

export function PulseEffect({ 
  children, 
  color = '#8ac4ff',
  scale = 1.05
}: { 
  children: React.ReactNode; 
  color?: string;
  scale?: number;
}) {
  return (
    <div style={{
      animation: `pulse ${2}s ease-in-out infinite`,
      boxShadow: `0 0 20px ${color}40`
    }}>
      {children}
      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); box-shadow: 0 0 20px ${color}40; }
          50% { transform: scale(${scale}); box-shadow: 0 0 30px ${color}60; }
        }
      `}</style>
    </div>
  );
}

export function RippleEffect({ 
  x, 
  y, 
  color = '#8ac4ff',
  duration = 600,
  onComplete 
}: { 
  x: number; 
  y: number; 
  color?: string;
  duration?: number;
  onComplete?: () => void;
}) {
  const [size, setSize] = useState(0);
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    const startTime = Date.now();
    
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = elapsed / duration;
      
      setSize(progress * 200);
      setOpacity(1 - progress);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        onComplete?.();
      }
    };
    
    requestAnimationFrame(animate);
  }, [duration, onComplete]);

  return (
    <div style={{
      position: 'absolute',
      left: x - size / 2,
      top: y - size / 2,
      width: size,
      height: size,
      borderRadius: '50%',
      border: `2px solid ${color}`,
      opacity,
      pointerEvents: 'none'
    }} />
  );
}
