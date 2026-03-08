import { useState, useEffect, useRef, useCallback } from 'react';

interface Zone {
  id: string;
  name: string;
  nameCn: string;
  levelRange: [number, number];
  description: string;
  position: { x: number; y: number };
  color: string;
  isUnlocked: boolean;
  npcs?: string[];
  resources?: string[];
  enemies?: string[];
}

interface WorldMapVisualizationProps {
  zones: Zone[];
  currentZone: string;
  playerPosition: { x: number; y: number };
  mapControlMode: 'click' | 'wasd' | 'joystick' | 'auto';
  onZoneSelect?: (zoneId: string) => void;
  onPlayerMove?: (x: number, y: number) => void;
}

const ZONES: Zone[] = [
  {
    id: 'starfall_village',
    name: 'Starfall Village',
    nameCn: '星穹村',
    levelRange: [1, 10],
    description: '宁静祥和的新手村，冒险者的起点',
    position: { x: 50, y: 60 },
    color: '#4a9eff',
    isUnlocked: true,
    npcs: ['长老奥尔德里克', '商人塔利', '训练师'],
  },
  {
    id: 'holy_light_plains',
    name: 'Holy Light Plains',
    nameCn: '圣光平原',
    levelRange: [5, 15],
    description: '广阔的平原，圣光联盟的领地',
    position: { x: 50, y: 30 },
    color: '#ffdd44',
    isUnlocked: true,
    enemies: ['哥布林', '野狼'],
  },
  {
    id: 'silvermoon_forest',
    name: 'Silvermoon Forest',
    nameCn: '银月森林',
    levelRange: [10, 20],
    description: '神秘的古老森林，精灵的家园',
    position: { x: 20, y: 50 },
    color: '#44ff88',
    isUnlocked: true,
    resources: ['草药', '木材'],
    enemies: ['暗影狼', '树精'],
  },
  {
    id: 'shadow_canyon',
    name: 'Shadow Canyon',
    nameCn: '暗影峡谷',
    levelRange: [15, 25],
    description: '危险的峡谷，暗影教派的据点',
    position: { x: 80, y: 50 },
    color: '#8844cc',
    isUnlocked: false,
    enemies: ['暗影教徒', '骷髅战士'],
  },
  {
    id: 'ancient_ruins',
    name: 'Ancient Ruins',
    nameCn: '远古遗迹',
    levelRange: [20, 30],
    description: '充满神秘的远古遗迹，藏有无数宝藏',
    position: { x: 50, y: 85 },
    color: '#ff8844',
    isUnlocked: false,
  },
];

export function WorldMapVisualization({ 
  zones = ZONES, 
  currentZone, 
  playerPosition, 
  mapControlMode,
  onZoneSelect,
  onPlayerMove
}: WorldMapVisualizationProps) {
  const [zoom, setZoom] = useState(1);
  const [selectedZone, setSelectedZone] = useState<Zone | null>(null);
  const [localPlayerPos, setLocalPlayerPos] = useState(playerPosition);
  const [keys, setKeys] = useState<Set<string>>(new Set());
  const [joystickActive, setJoystickActive] = useState(false);
  const [joystickDir, setJoystickDir] = useState({ x: 0, y: 0 });
  const mapRef = useRef<HTMLDivElement>(null);
  const joystickRef = useRef<HTMLDivElement>(null);
  const joystickHandleRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number>();

  useEffect(() => {
    setLocalPlayerPos(playerPosition);
  }, [playerPosition]);

  const isMobile = typeof navigator !== 'undefined' && /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

  const getEffectiveControlMode = () => {
    if (mapControlMode === 'auto') {
      return isMobile ? 'joystick' : 'click';
    }
    return mapControlMode;
  };

  const effectiveMode = getEffectiveControlMode();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (effectiveMode === 'wasd') {
        const key = e.key.toLowerCase();
        if (['w', 'a', 's', 'd'].includes(key)) {
          e.preventDefault();
          setKeys(prev => new Set([...prev, key]));
        }
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (effectiveMode === 'wasd') {
        const key = e.key.toLowerCase();
        if (['w', 'a', 's', 'd'].includes(key)) {
          setKeys(prev => {
            const newKeys = new Set(prev);
            newKeys.delete(key);
            return newKeys;
          });
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [effectiveMode]);

  useEffect(() => {
    let lastTime = performance.now();
    const moveSpeed = 0.5;

    const gameLoop = (currentTime: number) => {
      const deltaTime = (currentTime - lastTime) / 16.67;
      lastTime = currentTime;

      let dx = 0;
      let dy = 0;

      if (effectiveMode === 'wasd') {
        if (keys.has('w')) dy -= moveSpeed * deltaTime;
        if (keys.has('s')) dy += moveSpeed * deltaTime;
        if (keys.has('a')) dx -= moveSpeed * deltaTime;
        if (keys.has('d')) dx += moveSpeed * deltaTime;
      } else if (effectiveMode === 'joystick') {
        dx = joystickDir.x * moveSpeed * deltaTime;
        dy = joystickDir.y * moveSpeed * deltaTime;
      }

      if (dx !== 0 || dy !== 0) {
        setLocalPlayerPos(prev => {
          const newX = Math.max(0, Math.min(100, prev.x + dx));
          const newY = Math.max(0, Math.min(100, prev.y + dy));
          onPlayerMove?.(newX, newY);
          return { x: newX, y: newY };
        });
      }

      animationFrameRef.current = requestAnimationFrame(gameLoop);
    };

    animationFrameRef.current = requestAnimationFrame(gameLoop);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [keys, joystickDir, effectiveMode, onPlayerMove]);

  const handleJoystickStart = useCallback((_e: React.MouseEvent | React.TouchEvent) => {
    if (!joystickRef.current) return;
    setJoystickActive(true);
  }, []);

  const handleJoystickMove = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    if (!joystickActive || !joystickRef.current || !joystickHandleRef.current) return;

    const rect = joystickRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    let clientX, clientY;
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    let dx = (clientX - centerX) / (rect.width / 2);
    let dy = (clientY - centerY) / (rect.height / 2);

    const distance = Math.sqrt(dx * dx + dy * dy);
    if (distance > 1) {
      dx /= distance;
      dy /= distance;
    }

    setJoystickDir({ x: dx, y: dy });

    const handleX = dx * 40;
    const handleY = dy * 40;
    joystickHandleRef.current.style.transform = `translate(${handleX}px, ${handleY}px)`;
  }, [joystickActive]);

  const handleJoystickEnd = useCallback(() => {
    setJoystickActive(false);
    setJoystickDir({ x: 0, y: 0 });
    if (joystickHandleRef.current) {
      joystickHandleRef.current.style.transform = 'translate(0, 0)';
    }
  }, []);

  const handleMapClick = useCallback((e: React.MouseEvent) => {
    if (effectiveMode !== 'click' || !mapRef.current) return;

    const rect = mapRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    const normalizedX = Math.max(0, Math.min(100, x));
    const normalizedY = Math.max(0, Math.min(100, y));

    setLocalPlayerPos({ x: normalizedX, y: normalizedY });
    onPlayerMove?.(normalizedX, normalizedY);

    const clickedZone = zones.find(zone => {
      const zoneX = zone.position.x;
      const zoneY = zone.position.y;
      const distance = Math.sqrt(Math.pow(normalizedX - zoneX, 2) + Math.pow(normalizedY - zoneY, 2));
      return distance < 10;
    });

    if (clickedZone && clickedZone.isUnlocked) {
      setSelectedZone(clickedZone);
      onZoneSelect?.(clickedZone.id);
    }
  }, [effectiveMode, zones, onZoneSelect, onPlayerMove]);

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 min-h-0 relative">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-bold text-slate-300">世界地图</h3>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setZoom(Math.max(0.5, zoom - 0.1))}
              className="p-2 rounded-lg bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
              </svg>
            </button>
            <span className="text-sm text-slate-400 w-12 text-center">{Math.round(zoom * 100)}%</span>
            <button
              onClick={() => setZoom(Math.min(2, zoom + 0.1))}
              className="p-2 rounded-lg bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </button>
          </div>
        </div>

        <div 
          ref={mapRef}
          className="h-full rounded-xl overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700/50 relative cursor-crosshair"
          onClick={handleMapClick}
        >
          <div className="absolute inset-0 opacity-30">
            <div className="absolute inset-0" style={{
              backgroundImage: `
                radial-gradient(circle at 20% 30%, rgba(74, 158, 255, 0.1) 0%, transparent 50%),
                radial-gradient(circle at 80% 70%, rgba(136, 68, 204, 0.1) 0%, transparent 50%),
                radial-gradient(circle at 50% 50%, rgba(255, 221, 68, 0.05) 0%, transparent 70%)
              `
            }} />
          </div>

          <div 
            className="absolute inset-0 transition-transform duration-300"
            style={{ transform: `scale(${zoom})` }}
          >
            <svg className="absolute inset-0 w-full h-full">
              <defs>
                <pattern id="worldGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(148, 163, 184, 0.1)" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#worldGrid)" />
              
              <g stroke="rgba(148, 163, 184, 0.3)" strokeWidth="2" strokeDasharray="8,4">
                <line x1="50%" y1="60%" x2="50%" y2="30%" />
                <line x1="50%" y1="60%" x2="20%" y2="50%" />
                <line x1="50%" y1="60%" x2="80%" y2="50%" />
                <line x1="50%" y1="60%" x2="50%" y2="85%" />
              </g>
            </svg>

            {zones.map((zone) => {
              const isCurrent = zone.id === currentZone;
              return (
                <div
                  key={zone.id}
                  className={`
                    absolute cursor-pointer transition-all duration-300
                    ${zone.isUnlocked ? 'opacity-100' : 'opacity-40'}
                    ${isCurrent ? 'scale-110' : 'hover:scale-105'}
                  `}
                  style={{
                    left: `${zone.position.x}%`,
                    top: `${zone.position.y}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (zone.isUnlocked) {
                      setSelectedZone(zone);
                      onZoneSelect?.(zone.id);
                    }
                  }}
                >
                  <div className={`
                    relative px-4 py-3 rounded-xl
                    ${isCurrent 
                      ? 'bg-gradient-to-br from-blue-600/90 to-purple-600/90 ring-2 ring-blue-400 ring-offset-2 ring-offset-slate-900' 
                      : 'bg-slate-800/80 hover:bg-slate-700/80'
                    }
                    border-2 border-slate-600/50
                    shadow-lg
                  `}
                  style={{
                    borderColor: isCurrent ? zone.color : undefined,
                    boxShadow: isCurrent ? `0 0 20px ${zone.color}40` : undefined,
                  }}
                  >
                    <div className="text-center">
                      <h4 className="font-bold text-sm" style={{ color: isCurrent ? '#fff' : zone.color }}>
                        {zone.nameCn}
                      </h4>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Lv.{zone.levelRange[0]}-{zone.levelRange[1]}
                      </p>
                    </div>
                    
                    {isCurrent && (
                      <div className="absolute -top-2 -right-2 w-4 h-4 bg-blue-500 rounded-full animate-ping" />
                    )}
                    
                    {!zone.isUnlocked && (
                      <div className="absolute inset-0 flex items-center justify-center bg-slate-900/60 rounded-xl">
                        <span className="text-2xl">🔒</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            <div
              className="absolute transition-all duration-300 ease-out"
              style={{
                left: `${localPlayerPos.x}%`,
                top: `${localPlayerPos.y}%`,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-xl shadow-lg shadow-blue-500/50 animate-pulse">
                  🧙
                </div>
                <div className="absolute inset-0 rounded-full border-2 border-blue-400 animate-ping" style={{ animationDuration: '2s' }} />
              </div>
            </div>
          </div>

          {effectiveMode === 'joystick' && (
            <div 
              ref={joystickRef}
              className="absolute bottom-4 left-4 w-32 h-32 rounded-full bg-slate-800/70 border-2 border-slate-600/50 flex items-center justify-center"
              onMouseDown={handleJoystickStart}
              onMouseMove={handleJoystickMove}
              onMouseUp={handleJoystickEnd}
              onMouseLeave={handleJoystickEnd}
              onTouchStart={handleJoystickStart}
              onTouchMove={handleJoystickMove}
              onTouchEnd={handleJoystickEnd}
            >
              <div 
                ref={joystickHandleRef}
                className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 shadow-lg transition-transform"
              />
            </div>
          )}

          {(effectiveMode === 'wasd' || effectiveMode === 'click') && (
            <div className="absolute bottom-4 right-4 px-3 py-2 rounded-lg bg-slate-800/70 border border-slate-700/50 text-xs text-slate-400">
              {effectiveMode === 'wasd' ? 'WASD 移动' : '点击地图移动'}
            </div>
          )}
        </div>
      </div>

      {selectedZone && (
        <div className="mt-4 p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
          <div className="flex items-center gap-3 mb-3">
            <div 
              className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
              style={{ backgroundColor: `${selectedZone.color}30`, border: `2px solid ${selectedZone.color}` }}
            >
              🏰
            </div>
            <div>
              <h3 className="font-bold text-lg" style={{ color: selectedZone.color }}>
                {selectedZone.nameCn}
              </h3>
              <p className="text-sm text-slate-400">Lv.{selectedZone.levelRange[0]}-{selectedZone.levelRange[1]}</p>
            </div>
          </div>
          
          <p className="text-sm text-slate-300 mb-3">{selectedZone.description}</p>
          
          {selectedZone.npcs && (
            <div className="mb-2">
              <p className="text-xs font-semibold text-slate-400 mb-1">NPC</p>
              <div className="flex flex-wrap gap-1">
                {selectedZone.npcs.map((npc, i) => (
                  <span key={i} className="px-2 py-0.5 bg-green-600/20 text-green-400 text-xs rounded-full">
                    {npc}
                  </span>
                ))}
              </div>
            </div>
          )}
          
          {selectedZone.resources && (
            <div className="mb-2">
              <p className="text-xs font-semibold text-slate-400 mb-1">资源</p>
              <div className="flex flex-wrap gap-1">
                {selectedZone.resources.map((res, i) => (
                  <span key={i} className="px-2 py-0.5 bg-amber-600/20 text-amber-400 text-xs rounded-full">
                    {res}
                  </span>
                ))}
              </div>
            </div>
          )}
          
          {selectedZone.enemies && (
            <div className="mb-3">
              <p className="text-xs font-semibold text-slate-400 mb-1">敌人</p>
              <div className="flex flex-wrap gap-1">
                {selectedZone.enemies.map((enemy, i) => (
                  <span key={i} className="px-2 py-0.5 bg-red-600/20 text-red-400 text-xs rounded-full">
                    {enemy}
                  </span>
                ))}
              </div>
            </div>
          )}
          
          {selectedZone.isUnlocked && selectedZone.id !== currentZone && (
            <button
              onClick={() => onZoneSelect?.(selectedZone.id)}
              className="w-full py-2 px-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white rounded-lg font-semibold transition-all"
            >
              前往此区域
            </button>
          )}
          
          {selectedZone.id === currentZone && (
            <div className="w-full py-2 px-4 bg-slate-700/50 text-slate-300 rounded-lg font-semibold text-center">
              当前位置
            </div>
          )}
        </div>
      )}
    </div>
  );
}
