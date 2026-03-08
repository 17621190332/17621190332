import React, { useState } from 'react';

export interface Building {
  id: string;
  name: string;
  nameCn: string;
  type: BuildingType;
  description: string;
  level: number;
  owner?: string;
  position: { x: number; y: number };
  size: { width: number; height: number };
  style: TangBuildingStyle;
  rooms: Room[];
  npcs: BuildingNPC[];
  services: BuildingService[];
  entranceFee?: number;
  requiredLevel?: number;
  icon: string;
}

export type BuildingType = 
  | 'residence' 
  | 'shop' 
  | 'tavern' 
  | 'blacksmith' 
  | 'alchemy' 
  | 'training' 
  | 'government' 
  | 'temple' 
  | 'teahouse' 
  | 'courtyard'
  | 'pavilion'
  | 'pagoda';

export type TangBuildingStyle = 
  | 'palace' 
  | 'temple' 
  | 'courtyard' 
  | 'pavilion' 
  | 'pagoda' 
  | 'shop_front'
  | 'tea_house'
  | 'government_office';

export interface Room {
  id: string;
  name: string;
  nameCn: string;
  type: 'bedroom' | 'living' | 'storage' | 'practice' | 'shop' | 'kitchen' | 'garden';
  description: string;
  furniture: Furniture[];
  npcs?: string[];
}

export interface Furniture {
  id: string;
  name: string;
  nameCn: string;
  type: 'bed' | 'table' | 'chair' | 'cabinet' | 'screen' | 'lamp' | 'incense' | 'painting' | 'plant';
  quality: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
  bonus?: { stat: string; value: number };
}

export interface BuildingNPC {
  id: string;
  name: string;
  nameCn: string;
  role: string;
  dialogue: string[];
  services?: string[];
}

export interface BuildingService {
  id: string;
  name: string;
  nameCn: string;
  type: 'rest' | 'trade' | 'craft' | 'train' | 'heal' | 'storage' | 'teleport';
  cost: number;
  description: string;
  duration?: number;
}

const TANG_BUILDINGS: Building[] = [
  {
    id: 'changle_palace',
    name: 'Changle Palace',
    nameCn: '长乐宫',
    type: 'government',
    description: '皇宫内苑，大唐权力的中心。金碧辉煌，气象万千。',
    level: 60,
    position: { x: 50, y: 20 },
    size: { width: 100, height: 80 },
    style: 'palace',
    rooms: [
      { id: 'throne', name: 'Throne Hall', nameCn: '金銮殿', type: 'living', description: '皇帝举行朝会之所', furniture: [] },
      { id: 'imperial_garden', name: 'Imperial Garden', nameCn: '御花园', type: 'garden', description: '皇家园林，奇花异草', furniture: [] }
    ],
    npcs: [
      { id: 'guard', name: 'Imperial Guard', nameCn: '御林军', role: '守卫', dialogue: ['闲杂人等不得靠近！', '这是皇宫禁地。'] }
    ],
    services: [],
    requiredLevel: 50,
    icon: '🏯'
  },
  {
    id: 'mingzhu_tavern',
    name: 'Mingzhu Tavern',
    nameCn: '明珠酒楼',
    type: 'tavern',
    description: '长安城最负盛名的酒楼，三层高楼，雕梁画栋。供应各色美酒佳肴。',
    level: 1,
    position: { x: 45, y: 45 },
    size: { width: 40, height: 30 },
    style: 'tea_house',
    rooms: [
      { id: 'main_hall', name: 'Main Hall', nameCn: '大堂', type: 'living', description: '宽敞的大堂，宾客满座', furniture: [] },
      { id: 'private_room_1', name: 'Private Room', nameCn: '雅间', type: 'living', description: '私密雅间，适合商谈', furniture: [] }
    ],
    npcs: [
      { id: 'waiter', name: 'Xiao Er', nameCn: '小二', role: '店小二', dialogue: ['客官里面请！', '今日有新到的女儿红。'] },
      { id: 'owner', name: 'Boss Wang', nameCn: '王掌柜', role: '掌柜', dialogue: ['欢迎光临明珠楼！'] }
    ],
    services: [
      { id: 'rest', name: 'Rest', nameCn: '休息', type: 'rest', cost: 50, description: '恢复体力', duration: 60 },
      { id: 'food', name: 'Fine Dining', nameCn: '美食', type: 'heal', cost: 100, description: '恢复生命值' }
    ],
    icon: '🏮'
  },
  {
    id: 'dragon_forge',
    name: 'Dragon Forge',
    nameCn: '龙渊铁铺',
    type: 'blacksmith',
    description: '长安城最好的铁匠铺，炉火日夜不息。可打造、强化各类兵器铠甲。',
    level: 5,
    position: { x: 60, y: 55 },
    size: { width: 30, height: 25 },
    style: 'shop_front',
    rooms: [
      { id: 'forge', name: 'Forge', nameCn: '锻造间', type: 'practice', description: '火炉熊熊，锤声阵阵', furniture: [] },
      { id: 'display', name: 'Display Hall', nameCn: '展示厅', type: 'shop', description: '陈列着各种兵器', furniture: [] }
    ],
    npcs: [
      { id: 'blacksmith', name: 'Master Zhang', nameCn: '张铁匠', role: '铁匠大师', dialogue: ['要打造兵器吗？', '我的手艺可是长安第一！'] }
    ],
    services: [
      { id: 'craft', name: 'Craft Weapon', nameCn: '打造武器', type: 'craft', cost: 500, description: '打造新武器' },
      { id: 'enhance', name: 'Enhance', nameCn: '强化装备', type: 'craft', cost: 200, description: '强化现有装备' }
    ],
    icon: '⚒️'
  },
  {
    id: 'immortal_pavilion',
    name: 'Immortal Pavilion',
    nameCn: '仙缘阁',
    type: 'alchemy',
    description: '丹药炼制之所，药香四溢。可炼制各类丹药，提升修为。',
    level: 10,
    position: { x: 35, y: 50 },
    size: { width: 35, height: 28 },
    style: 'pavilion',
    rooms: [
      { id: 'alchemy_room', name: 'Alchemy Room', nameCn: '炼丹房', type: 'practice', description: '丹炉在此', furniture: [] },
      { id: 'herb_storage', name: 'Herb Storage', nameCn: '药材库', type: 'storage', description: '存放各种药材', furniture: [] }
    ],
    npcs: [
      { id: 'alchemist', name: 'Elder Li', nameCn: '李长老', role: '炼丹师', dialogue: ['炼丹需要耐心...', '药材的品质决定丹药的品质。'] }
    ],
    services: [
      { id: 'alchemy', name: 'Alchemy', nameCn: '炼丹', type: 'craft', cost: 300, description: '炼制丹药' }
    ],
    icon: '🧪'
  },
  {
    id: 'cloud_training',
    name: 'Cloud Training Hall',
    nameCn: '云霄武馆',
    type: 'training',
    description: '武学修炼之所，可学习新技能，提升武艺。',
    level: 1,
    position: { x: 55, y: 40 },
    size: { width: 45, height: 35 },
    style: 'courtyard',
    rooms: [
      { id: 'training_ground', name: 'Training Ground', nameCn: '练武场', type: 'practice', description: '宽阔的练武场地', furniture: [] },
      { id: 'library', name: 'Martial Library', nameCn: '武学阁', type: 'storage', description: '存放武功秘籍', furniture: [] }
    ],
    npcs: [
      { id: 'master', name: 'Master Chen', nameCn: '陈师傅', role: '武馆馆主', dialogue: ['练武先练心。', '今日要学什么招式？'] }
    ],
    services: [
      { id: 'train', name: 'Train Skills', nameCn: '修炼技能', type: 'train', cost: 200, description: '学习新技能' }
    ],
    icon: '⚔️'
  },
  {
    id: 'lotus_temple',
    name: 'Lotus Temple',
    nameCn: '莲花寺',
    type: 'temple',
    description: '佛门清净之地，可祈福、参悟，恢复心神。',
    level: 1,
    position: { x: 25, y: 35 },
    size: { width: 50, height: 40 },
    style: 'temple',
    rooms: [
      { id: 'main_hall', name: 'Main Hall', nameCn: '大雄宝殿', type: 'living', description: '庄严肃穆', furniture: [] },
      { id: 'meditation', name: 'Meditation Room', nameCn: '禅房', type: 'practice', description: '静心参悟之所', furniture: [] }
    ],
    npcs: [
      { id: 'abbot', name: 'Abbot Hui', nameCn: '慧空方丈', role: '方丈', dialogue: ['阿弥陀佛', '施主有何烦恼？'] }
    ],
    services: [
      { id: 'meditate', name: 'Meditate', nameCn: '参悟', type: 'rest', cost: 0, description: '恢复心神', duration: 120 },
      { id: 'bless', name: 'Blessing', nameCn: '祈福', type: 'heal', cost: 100, description: '获得祝福' }
    ],
    icon: '🛕'
  },
  {
    id: 'jade_teahouse',
    name: 'Jade Teahouse',
    nameCn: '玉露茶楼',
    type: 'teahouse',
    description: '品茗论道之所，可打听消息，结交江湖人士。',
    level: 1,
    position: { x: 40, y: 60 },
    size: { width: 35, height: 25 },
    style: 'tea_house',
    rooms: [
      { id: 'tea_hall', name: 'Tea Hall', nameCn: '茶厅', type: 'living', description: '茶香四溢', furniture: [] }
    ],
    npcs: [
      { id: 'tea_master', name: 'Tea Master Liu', nameCn: '刘茶师', role: '茶艺师', dialogue: ['这是今年的新茶。', '请品尝。'] }
    ],
    services: [
      { id: 'tea', name: 'Tea Service', nameCn: '品茶', type: 'rest', cost: 30, description: '恢复体力' }
    ],
    icon: '🍵'
  },
  {
    id: 'treasure_pavilion',
    name: 'Treasure Pavilion',
    nameCn: '聚宝阁',
    type: 'shop',
    description: '珍奇异宝汇聚之地，可购买稀有物品。',
    level: 15,
    position: { x: 65, y: 45 },
    size: { width: 40, height: 30 },
    style: 'shop_front',
    rooms: [
      { id: 'shop', name: 'Shop', nameCn: '商铺', type: 'shop', description: '琳琅满目', furniture: [] }
    ],
    npcs: [
      { id: 'merchant', name: 'Merchant Jin', nameCn: '金掌柜', role: '商人', dialogue: ['客官要买什么？', '这些都是上好的宝贝。'] }
    ],
    services: [
      { id: 'trade', name: 'Trade', nameCn: '交易', type: 'trade', cost: 0, description: '买卖物品' }
    ],
    icon: '🏪'
  },
  {
    id: 'phoenix_pagoda',
    name: 'Phoenix Pagoda',
    nameCn: '凤凰塔',
    type: 'pagoda',
    description: '九层宝塔，传说藏有上古秘宝。每层都有强大的守护者。',
    level: 30,
    position: { x: 75, y: 30 },
    size: { width: 30, height: 60 },
    style: 'pagoda',
    rooms: [
      { id: 'floor_1', name: 'First Floor', nameCn: '第一层', type: 'practice', description: '塔内第一层', furniture: [] },
      { id: 'floor_9', name: 'Ninth Floor', nameCn: '第九层', type: 'practice', description: '塔顶，藏有秘宝', furniture: [] }
    ],
    npcs: [],
    services: [
      { id: 'challenge', name: 'Challenge', nameCn: '挑战', type: 'train', cost: 500, description: '挑战宝塔' }
    ],
    requiredLevel: 25,
    icon: '🗼'
  }
];

export const BuildingSystem: React.FC<{
  buildings?: Building[];
  playerLevel?: number;
  playerGold?: number;
  currentZone?: string;
  onEnter?: (building: Building) => void;
  onUseService?: (buildingId: string, serviceId: string) => void;
}> = ({
  buildings = TANG_BUILDINGS,
  playerLevel = 1,
  playerGold = 0,
  currentZone: _currentZone = 'starfall_village',
  onEnter,
  onUseService
}) => {
  const [selectedBuilding, setSelectedBuilding] = useState<Building | null>(null);
  const [currentRoom, setCurrentRoom] = useState<Room | null>(null);
  const [isInside, setIsInside] = useState(false);
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');

  const canEnter = (building: Building) => {
    if (building.requiredLevel && playerLevel < building.requiredLevel) return false;
    if (building.entranceFee && playerGold < building.entranceFee) return false;
    return true;
  };

  const handleEnter = (building: Building) => {
    if (!canEnter(building)) return;
    setSelectedBuilding(building);
    setIsInside(true);
    setCurrentRoom(building.rooms[0] || null);
    onEnter?.(building);
  };

  const handleExit = () => {
    setIsInside(false);
    setSelectedBuilding(null);
    setCurrentRoom(null);
  };

  const getBuildingStyleInfo = (style: TangBuildingStyle) => {
    const styles: Record<TangBuildingStyle, { color: string; bgImage: string }> = {
      palace: { color: '#FFD700', bgImage: 'linear-gradient(135deg, #2c1810 0%, #4a2c1a 50%, #1a0f0a 100%)' },
      temple: { color: '#E6CC80', bgImage: 'linear-gradient(135deg, #1a2a1a 0%, #2d3d2d 50%, #0f1a0f 100%)' },
      courtyard: { color: '#88CC88', bgImage: 'linear-gradient(135deg, #1a2a1a 0%, #2a3a2a 50%, #0f1a0f 100%)' },
      pavilion: { color: '#88AACC', bgImage: 'linear-gradient(135deg, #1a1a2a 0%, #2a2a3a 50%, #0f0f1a 100%)' },
      pagoda: { color: '#CC8888', bgImage: 'linear-gradient(135deg, #2a1a1a 0%, #3a2a2a 50%, #1a0f0f 100%)' },
      shop_front: { color: '#CCAA88', bgImage: 'linear-gradient(135deg, #2a2010 0%, #3a3020 50%, #1a1008 100%)' },
      tea_house: { color: '#AACC88', bgImage: 'linear-gradient(135deg, #1a2010 0%, #2a3020 50%, #0f1008 100%)' },
      government_office: { color: '#AA88CC', bgImage: 'linear-gradient(135deg, #1a1020 0%, #2a2030 50%, #0f081a 100%)' }
    };
    return styles[style] || styles.courtyard;
  };

  if (isInside && selectedBuilding) {
    const styleInfo = getBuildingStyleInfo(selectedBuilding.style);
    
    return (
      <div 
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        style={{ background: 'rgba(0,0,0,0.9)' }}
      >
        <div 
          className="w-full max-w-4xl rounded-xl border-2 overflow-hidden"
          style={{ 
            background: styleInfo.bgImage,
            borderColor: styleInfo.color + '50'
          }}
        >
          <div 
            className="px-4 py-3 flex items-center justify-between border-b"
            style={{ borderColor: styleInfo.color + '30', background: 'rgba(0,0,0,0.3)' }}
          >
            <div className="flex items-center gap-3">
              <span className="text-3xl">{selectedBuilding.icon}</span>
              <div>
                <h2 className="text-xl font-bold" style={{ color: styleInfo.color }}>
                  {selectedBuilding.nameCn}
                </h2>
                <p className="text-xs text-gray-400">{selectedBuilding.description}</p>
              </div>
            </div>
            <button 
              onClick={handleExit}
              className="px-4 py-2 rounded-lg bg-red-900/50 hover:bg-red-800/50 text-red-300 text-sm transition-colors"
            >
              离开
            </button>
          </div>

          <div className="flex h-96">
            <div className="w-1/4 border-r border-gray-700/50 p-3 overflow-y-auto">
              <h3 className="text-sm font-bold text-gray-300 mb-2">房间</h3>
              {selectedBuilding.rooms.map(room => (
                <button
                  key={room.id}
                  onClick={() => setCurrentRoom(room)}
                  className={`w-full text-left p-2 rounded mb-1 text-sm transition-colors ${
                    currentRoom?.id === room.id 
                      ? 'bg-blue-900/50 border border-blue-500/50' 
                      : 'bg-gray-800/30 hover:bg-gray-700/30'
                  }`}
                >
                  <div className="font-bold text-gray-200">{room.nameCn}</div>
                  <div className="text-xs text-gray-500">{room.description}</div>
                </button>
              ))}
            </div>

            <div className="flex-1 p-4">
              {currentRoom ? (
                <div>
                  <h3 className="text-lg font-bold text-gray-200 mb-2">{currentRoom.nameCn}</h3>
                  <p className="text-sm text-gray-400 mb-4">{currentRoom.description}</p>
                  
                  {selectedBuilding.npcs.length > 0 && (
                    <div className="mb-4">
                      <h4 className="text-sm font-bold text-gray-300 mb-2">NPC</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {selectedBuilding.npcs.map(npc => (
                          <div key={npc.id} className="p-2 rounded bg-gray-800/30 border border-gray-700/30">
                            <div className="font-bold text-sm text-yellow-400">{npc.nameCn}</div>
                            <div className="text-xs text-gray-500">{npc.role}</div>
                            <div className="text-xs text-gray-400 mt-1 italic">"{npc.dialogue[0]}"</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedBuilding.services.length > 0 && (
                    <div>
                      <h4 className="text-sm font-bold text-gray-300 mb-2">服务</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {selectedBuilding.services.map(service => (
                          <button
                            key={service.id}
                            onClick={() => onUseService?.(selectedBuilding.id, service.id)}
                            className="p-3 rounded bg-purple-900/30 border border-purple-500/30 hover:bg-purple-800/30 text-left transition-colors"
                          >
                            <div className="font-bold text-sm text-purple-300">{service.nameCn}</div>
                            <div className="text-xs text-gray-400">{service.description}</div>
                            <div className="text-xs text-yellow-400 mt-1">费用: {service.cost} 金币</div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center justify-center h-full text-gray-500">
                  选择一个房间查看详情
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-bold text-gray-300">🏛️ 唐朝建筑</h3>
        <div className="flex gap-1">
          <button
            onClick={() => setViewMode('list')}
            className={`px-2 py-1 text-xs rounded ${viewMode === 'list' ? 'bg-blue-600' : 'bg-gray-700'}`}
          >
            列表
          </button>
          <button
            onClick={() => setViewMode('map')}
            className={`px-2 py-1 text-xs rounded ${viewMode === 'map' ? 'bg-blue-600' : 'bg-gray-700'}`}
          >
            地图
          </button>
        </div>
      </div>

      {viewMode === 'list' ? (
        <div className="flex-1 overflow-y-auto space-y-2">
          {buildings.map(building => {
            const styleInfo = getBuildingStyleInfo(building.style);
            const canEnterBuilding = canEnter(building);
            
            return (
              <div 
                key={building.id}
                className="p-3 rounded-lg border transition-all cursor-pointer hover:border-opacity-80"
                style={{ 
                  background: styleInfo.bgImage,
                  borderColor: styleInfo.color + (canEnterBuilding ? '50' : '20'),
                  opacity: canEnterBuilding ? 1 : 0.6
                }}
                onClick={() => canEnterBuilding && handleEnter(building)}
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{building.icon}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold" style={{ color: styleInfo.color }}>
                        {building.nameCn}
                      </span>
                      {building.requiredLevel && (
                        <span className="text-xs px-1.5 py-0.5 rounded bg-gray-800/50 text-gray-400">
                          Lv.{building.requiredLevel}+
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-400 mt-1">{building.description}</p>
                    <div className="flex items-center gap-3 mt-2 text-xs">
                      {building.services.length > 0 && (
                        <span className="text-purple-400">
                          🔮 {building.services.length}项服务
                        </span>
                      )}
                      {building.npcs.length > 0 && (
                        <span className="text-yellow-400">
                          👥 {building.npcs.length}位NPC
                        </span>
                      )}
                      {building.entranceFee && (
                        <span className="text-yellow-400">
                          💰 入场费: {building.entranceFee}
                        </span>
                      )}
                    </div>
                  </div>
                  {!canEnterBuilding && (
                    <span className="text-xs text-red-400">
                      {building.requiredLevel && playerLevel < building.requiredLevel 
                        ? `需要等级${building.requiredLevel}` 
                        : '金币不足'}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="flex-1 relative rounded-lg overflow-hidden bg-gray-900/50 border border-gray-700/50">
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: `
              radial-gradient(circle at 50% 20%, rgba(255,215,0,0.3) 0%, transparent 30%),
              radial-gradient(circle at 30% 50%, rgba(136,170,204,0.2) 0%, transparent 25%),
              radial-gradient(circle at 70% 60%, rgba(170,136,204,0.2) 0%, transparent 25%)
            `
          }} />
          
          {buildings.map(building => {
            const styleInfo = getBuildingStyleInfo(building.style);
            const canEnterBuilding = canEnter(building);
            
            return (
              <div
                key={building.id}
                className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 hover:scale-110 transition-transform"
                style={{ 
                  left: `${building.position.x}%`, 
                  top: `${building.position.y}%`,
                  opacity: canEnterBuilding ? 1 : 0.5
                }}
                onClick={() => canEnterBuilding && handleEnter(building)}
              >
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center text-xl shadow-lg"
                  style={{ 
                    background: styleInfo.bgImage,
                    border: `2px solid ${styleInfo.color}`,
                    boxShadow: `0 0 10px ${styleInfo.color}40`
                  }}
                >
                  {building.icon}
                </div>
                <div 
                  className="absolute top-full left-1/2 transform -translate-x-1/2 mt-1 whitespace-nowrap text-xs font-bold"
                  style={{ color: styleInfo.color }}
                >
                  {building.nameCn}
                </div>
              </div>
            );
          })}
          
          <div className="absolute bottom-2 left-2 right-2 bg-black/50 rounded p-2 text-xs text-gray-400">
            点击建筑图标进入
          </div>
        </div>
      )}
    </div>
  );
};

export default BuildingSystem;
