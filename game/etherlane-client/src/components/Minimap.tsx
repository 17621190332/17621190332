import React, { useState, useEffect, useRef } from 'react';

interface MinimapProps {
  zones: any[];
  currentZone: string;
  playerPosition: { x: number; y: number };
  npcs?: Array<{ id: string; name: string; position: { x: number; y: number } }>;
  enemies?: Array<{ id: string; name: string; position: { x: number; y: number } }>;
  resources?: Array<{ id: string; name: string; position: { x: number; y: number } }>;
  size?: number;
  onZoneClick?: (zoneId: string) => void;
}

export const Minimap: React.FC<MinimapProps> = ({
  zones,
  currentZone,
  playerPosition,
  npcs = [],
  enemies = [],
  resources = [],
  size = 200,
  onZoneClick
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [hoveredZone, setHoveredZone] = useState<string | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const actualSize = isExpanded ? size * 2 : size;
    canvas.width = actualSize;
    canvas.height = actualSize;

    ctx.fillStyle = '#0a0a1a';
    ctx.fillRect(0, 0, actualSize, actualSize);

    ctx.strokeStyle = 'rgba(100, 150, 255, 0.2)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 10; i++) {
      const pos = (i / 10) * actualSize;
      ctx.beginPath();
      ctx.moveTo(pos, 0);
      ctx.lineTo(pos, actualSize);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, pos);
      ctx.lineTo(actualSize, pos);
      ctx.stroke();
    }

    zones.forEach(zone => {
      const x = (zone.position.x / 100) * actualSize;
      const y = (zone.position.y / 100) * actualSize;
      const radius = zone.id === currentZone ? 12 : 8;
      
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fillStyle = zone.id === currentZone ? '#4a9eff' : zone.color || '#666';
      ctx.fill();
      
      if (zone.id === currentZone) {
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    });

    const playerX = (playerPosition.x / 100) * actualSize;
    const playerY = (playerPosition.y / 100) * actualSize;
    
    ctx.beginPath();
    ctx.arc(playerX, playerY, 6, 0, Math.PI * 2);
    ctx.fillStyle = '#ff4444';
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(playerX, playerY - 10);
    ctx.lineTo(playerX - 5, playerY - 5);
    ctx.lineTo(playerX + 5, playerY - 5);
    ctx.closePath();
    ctx.fillStyle = '#ff4444';
    ctx.fill();

    npcs.forEach(npc => {
      const x = (npc.position.x / 100) * actualSize;
      const y = (npc.position.y / 100) * actualSize;
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#44ff44';
      ctx.fill();
    });

    enemies.forEach(enemy => {
      const x = (enemy.position.x / 100) * actualSize;
      const y = (enemy.position.y / 100) * actualSize;
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#ff4444';
      ctx.fill();
    });

    resources.forEach(resource => {
      const x = (resource.position.x / 100) * actualSize;
      const y = (resource.position.y / 100) * actualSize;
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fillStyle = '#ffdd44';
      ctx.fill();
    });

    ctx.strokeStyle = 'rgba(100, 150, 255, 0.5)';
    ctx.lineWidth = 2;
    ctx.strokeRect(0, 0, actualSize, actualSize);

  }, [zones, currentZone, playerPosition, npcs, enemies, resources, size, isExpanded]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas || !onZoneClick) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const actualSize = isExpanded ? size * 2 : size;

    const clickedZone = zones.find(zone => {
      const zoneX = (zone.position.x / 100) * actualSize;
      const zoneY = (zone.position.y / 100) * actualSize;
      const distance = Math.sqrt((x - zoneX) ** 2 + (y - zoneY) ** 2);
      return distance < 15;
    });

    if (clickedZone) {
      onZoneClick(clickedZone.id);
    }
  };

  const handleCanvasMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const actualSize = isExpanded ? size * 2 : size;

    const hovered = zones.find(zone => {
      const zoneX = (zone.position.x / 100) * actualSize;
      const zoneY = (zone.position.y / 100) * actualSize;
      const distance = Math.sqrt((x - zoneX) ** 2 + (y - zoneY) ** 2);
      return distance < 15;
    });

    setHoveredZone(hovered ? hovered.id : null);
  };

  return (
    <div className="relative">
      <div 
        className="absolute top-2 right-2 z-50"
        style={{ 
          width: isExpanded ? size * 2 : size, 
          height: isExpanded ? size * 2 : size 
        }}
      >
        <div className="relative bg-gray-900/90 rounded-lg border border-gray-700 overflow-hidden shadow-lg">
          <div className="absolute top-0 left-0 right-0 bg-gray-800/90 px-2 py-1 flex items-center justify-between z-10">
            <span className="text-xs text-gray-300 font-bold">小地图</span>
            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-xs text-gray-400 hover:text-white"
            >
              {isExpanded ? '缩小' : '放大'}
            </button>
          </div>
          
          <canvas 
            ref={canvasRef}
            className="cursor-pointer mt-6"
            onClick={handleCanvasClick}
            onMouseMove={handleCanvasMouseMove}
          />
          
          {hoveredZone && (
            <div className="absolute bottom-8 left-2 right-2 bg-gray-800/90 px-2 py-1 rounded text-xs text-gray-300">
              {zones.find(z => z.id === hoveredZone)?.name}
            </div>
          )}
          
          <div className="absolute bottom-0 left-0 right-0 bg-gray-800/90 px-2 py-1 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-red-500" />
                <span className="text-gray-400">玩家</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-gray-400">NPC</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-yellow-500" />
                <span className="text-gray-400">资源</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const MinimapWithControls: React.FC<MinimapProps & {
  showControls?: boolean;
  onToggleVisibility?: () => void;
}> = (props) => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) {
    return (
      <button 
        onClick={() => setIsVisible(true)}
        className="fixed top-2 right-2 z-50 bg-gray-800/90 border border-gray-700 rounded px-3 py-1 text-xs text-gray-300 hover:text-white"
      >
        显示小地图
      </button>
    );
  }

  return (
    <div className="relative">
      {props.showControls && (
        <button 
          onClick={() => setIsVisible(false)}
          className="absolute top-0 right-0 z-50 bg-gray-800 border border-gray-700 rounded px-2 py-1 text-xs text-gray-400 hover:text-white"
        >
          ×
        </button>
      )}
      <Minimap {...props} />
    </div>
  );
};

export default Minimap;
