import { useState } from 'react';
import { ModernUIPanel } from './ModernUIPanel';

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

interface MapMarker {
  id: string;
  type: 'quest' | 'npc' | 'enemy' | 'treasure' | 'waypoint';
  position: { x: number; y: number };
  title: string;
  subtitle?: string;
}

interface ModernMapProps {
  zones: Zone[];
  currentZone: string;
  markers: MapMarker[];
  playerPosition: { x: number; y: number };
  onZoneSelect?: (zoneId: string) => void;
  onMarkerClick?: (markerId: string) => void;
  onClose?: () => void;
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

const MAP_MARKERS: MapMarker[] = [
  { id: 'm1', type: 'npc', position: { x: 48, y: 58 }, title: '长老奥尔德里克', subtitle: '任务NPC' },
  { id: 'm2', type: 'quest', position: { x: 52, y: 62 }, title: '新手任务', subtitle: '消灭5只哥布林' },
  { id: 'm3', type: 'waypoint', position: { x: 50, y: 55 }, title: '传送点', subtitle: '快速旅行' },
];

export function ModernMap({ 
  zones = ZONES, 
  currentZone, 
  markers = MAP_MARKERS, 
  playerPosition, 
  onZoneSelect, 
  onMarkerClick, 
  onClose 
}: ModernMapProps) {
  const [zoom, setZoom] = useState(1);
  const [selectedZone, setSelectedZone] = useState<Zone | null>(null);
  const [showLegend, setShowLegend] = useState(true);

  const MARKER_ICONS = {
    quest: '📜',
    npc: '👤',
    enemy: '⚔️',
    treasure: '💎',
    waypoint: '🌀',
  };

  const MARKER_COLORS = {
    quest: '#ffdd44',
    npc: '#44ff88',
    enemy: '#ff4444',
    treasure: '#8844ff',
    waypoint: '#4488ff',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <ModernUIPanel 
        title="艾瑟兰大陆地图" 
        onClose={onClose}
        className="w-full max-w-6xl h-full max-h-[90vh]"
        actions={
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
            <button
              onClick={() => setZoom(1)}
              className="px-3 py-2 rounded-lg bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 text-sm transition-colors"
            >
              重置
            </button>
          </div>
        }
      >
        <div className="flex gap-6 h-[calc(100vh-200px)]">
          <div className="flex-1 relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700/50">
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
                  <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(148, 163, 184, 0.1)" strokeWidth="1"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
                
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
                    onClick={() => {
                      setSelectedZone(zone);
                      if (zone.isUnlocked) {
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

              {markers.map((marker) => (
                <div
                  key={marker.id}
                  className="absolute cursor-pointer group"
                  style={{
                    left: `${marker.position.x}%`,
                    top: `${marker.position.y}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  onClick={() => onMarkerClick?.(marker.id)}
                >
                  <div 
                    className="w-8 h-8 rounded-full flex items-center justify-center text-lg shadow-lg transition-transform group-hover:scale-125"
                    style={{ 
                      backgroundColor: `${MARKER_COLORS[marker.type]}40`,
                      border: `2px solid ${MARKER_COLORS[marker.type]}`,
                    }}
                  >
                    {MARKER_ICONS[marker.type]}
                  </div>
                  
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-1.5 bg-slate-900/95 rounded-lg border border-slate-700/50 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                    <p className="text-sm font-semibold" style={{ color: MARKER_COLORS[marker.type] }}>
                      {marker.title}
                    </p>
                    {marker.subtitle && (
                      <p className="text-xs text-slate-400">{marker.subtitle}</p>
                    )}
                  </div>
                </div>
              ))}

              <div
                className="absolute"
                style={{
                  left: `${playerPosition.x}%`,
                  top: `${playerPosition.y}%`,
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
          </div>

          <div className="w-80 flex flex-col gap-4">
            {selectedZone && (
              <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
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

            {showLegend && (
              <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold text-slate-200">图例</h4>
                  <button
                    onClick={() => setShowLegend(false)}
                    className="text-slate-500 hover:text-slate-300"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <div className="space-y-2">
                  {Object.entries(MARKER_ICONS).map(([type, icon]) => (
                    <div key={type} className="flex items-center gap-2">
                      <div 
                        className="w-6 h-6 rounded-full flex items-center justify-center text-sm"
                        style={{ 
                          backgroundColor: `${MARKER_COLORS[type as keyof typeof MARKER_COLORS]}40`,
                          border: `1px solid ${MARKER_COLORS[type as keyof typeof MARKER_COLORS]}`,
                        }}
                      >
                        {icon}
                      </div>
                      <span className="text-sm text-slate-300">
                        {type === 'quest' ? '任务' : 
                         type === 'npc' ? 'NPC' :
                         type === 'enemy' ? '敌人' :
                         type === 'treasure' ? '宝藏' : '传送点'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {!showLegend && (
              <button
                onClick={() => setShowLegend(true)}
                className="py-2 px-4 bg-slate-800/50 hover:bg-slate-700/50 text-slate-300 rounded-lg border border-slate-700/50 transition-colors"
              >
                显示图例
              </button>
            )}
          </div>
        </div>
      </ModernUIPanel>
    </div>
  );
}
