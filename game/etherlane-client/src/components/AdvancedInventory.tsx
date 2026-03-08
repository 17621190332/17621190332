import { useState, useRef } from 'react';
import { ModernUIPanel } from './ModernUIPanel';

interface Item {
  id: string;
  name: string;
  nameCn: string;
  type: 'weapon' | 'armor' | 'consumable' | 'quest' | 'fragment' | 'material';
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary' | 'artifact';
  level: number;
  stats?: {
    attack?: number;
    defense?: number;
    magicAttack?: number;
    magicDefense?: number;
    hp?: number;
    mp?: number;
    speed?: number;
    critRate?: number;
  };
  description: string;
  icon: string;
  quantity: number;
  slot?: string;
  equipped?: boolean;
  enhanceLevel?: number;
  order: number;
}

interface EquipmentSlot {
  name: string;
  slot: string;
  position: { x: number; y: number };
}

const EQUIPMENT_SLOTS: EquipmentSlot[] = [
  { name: '头盔', slot: 'helmet', position: { x: 1, y: 0 } },
  { name: '项链', slot: 'necklace', position: { x: 1, y: 1 } },
  { name: '胸甲', slot: 'chest', position: { x: 1, y: 2 } },
  { name: '护腕', slot: 'bracers', position: { x: 0, y: 2 } },
  { name: '手套', slot: 'gloves', position: { x: 2, y: 2 } },
  { name: '腰带', slot: 'belt', position: { x: 1, y: 3 } },
  { name: '护腿', slot: 'legs', position: { x: 1, y: 4 } },
  { name: '靴子', slot: 'boots', position: { x: 1, y: 5 } },
  { name: '戒指1', slot: 'ring1', position: { x: 0, y: 4 } },
  { name: '戒指2', slot: 'ring2', position: { x: 2, y: 4 } },
  { name: '主手武器', slot: 'weapon', position: { x: 0, y: 1 } },
  { name: '副手武器', slot: 'offhand', position: { x: 2, y: 1 } },
];

const RARITY_COLORS: Record<string, string> = {
  common: 'from-gray-400 to-gray-600',
  uncommon: 'from-green-400 to-green-600',
  rare: 'from-blue-400 to-blue-600',
  epic: 'from-purple-400 to-purple-600',
  legendary: 'from-orange-400 to-orange-600',
  artifact: 'from-yellow-400 to-amber-600',
};

const RARITY_GLOW: Record<string, string> = {
  common: 'shadow-gray-400/20',
  uncommon: 'shadow-green-400/20',
  rare: 'shadow-blue-400/20',
  epic: 'shadow-purple-400/20',
  legendary: 'shadow-orange-400/20',
  artifact: 'shadow-yellow-400/30',
};

const RARITY_NAMES: Record<string, string> = {
  common: '普通',
  uncommon: '优秀',
  rare: '精良',
  epic: '史诗',
  legendary: '传说',
  artifact: '神器',
};

interface AdvancedInventoryProps {
  items: Item[];
  equippedItems: Record<string, Item | null>;
  onEquip?: (itemId: string) => void;
  onUnequip?: (slot: string) => void;
  onUse?: (itemId: string) => void;
  onReorder?: (items: Item[]) => void;
  onClose?: () => void;
}

export function AdvancedInventory({ 
  items, 
  equippedItems, 
  onEquip, 
  onUnequip, 
  onUse, 
  onReorder, 
  onClose 
}: AdvancedInventoryProps) {
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);
  const [compareItem, setCompareItem] = useState<Item | null>(null);
  const [filterType, setFilterType] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('custom');
  const [draggedItem, setDraggedItem] = useState<Item | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const inventoryRef = useRef<HTMLDivElement>(null);

  const filterTypes = [
    { value: 'all', label: '全部' },
    { value: 'weapon', label: '武器' },
    { value: 'armor', label: '防具' },
    { value: 'consumable', label: '消耗品' },
    { value: 'material', label: '材料' },
  ];

  const sortOptions = [
    { value: 'custom', label: '自定义' },
    { value: 'rarity', label: '稀有度' },
    { value: 'level', label: '等级' },
    { value: 'name', label: '名称' },
  ];

  const filteredItems = items.filter(item => 
    filterType === 'all' || item.type === filterType
  );

  const sortedItems = [...filteredItems].sort((a, b) => {
    if (sortBy === 'custom') {
      return a.order - b.order;
    } else if (sortBy === 'rarity') {
      const rarityOrder = ['common', 'uncommon', 'rare', 'epic', 'legendary', 'artifact'];
      return rarityOrder.indexOf(b.rarity) - rarityOrder.indexOf(a.rarity);
    } else if (sortBy === 'level') {
      return b.level - a.level;
    } else {
      return a.nameCn.localeCompare(b.nameCn);
    }
  });

  const handleDragStart = (e: React.DragEvent, item: Item) => {
    setDraggedItem(item);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', item.id);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedItem && dragOverIndex !== index) {
      setDragOverIndex(index);
    }
  };

  const handleDragEnd = () => {
    setDraggedItem(null);
    setDragOverIndex(null);
  };

  const handleDrop = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    if (draggedItem && draggedItem.id !== sortedItems[targetIndex]?.id) {
      const newItems = [...items];
      const sourceIndex = newItems.findIndex(item => item.id === draggedItem.id);
      const targetItemIndex = newItems.findIndex(item => item.id === sortedItems[targetIndex]?.id);
      
      if (sourceIndex !== -1 && targetItemIndex !== -1) {
        const [movedItem] = newItems.splice(sourceIndex, 1);
        newItems.splice(targetItemIndex, 0, movedItem);
        
        newItems.forEach((item, idx) => {
          item.order = idx;
        });
        
        onReorder?.(newItems);
      }
    }
    handleDragEnd();
  };

  const handleCompare = (item: Item) => {
    if (compareItem?.id === item.id) {
      setCompareItem(null);
    } else {
      setCompareItem(item);
    }
  };

  const renderStatsComparison = (item1: Item, item2: Item) => {
    const allStats = new Set([
      ...(Object.keys(item1.stats || {}) as Array<keyof Item['stats']>),
      ...(Object.keys(item2.stats || {}) as Array<keyof Item['stats']>)
    ]);

    const statNames: Record<string, { name: string; icon: string; color: string }> = {
      attack: { name: '攻击力', icon: '⚔️', color: 'text-red-400' },
      defense: { name: '防御力', icon: '🛡️', color: 'text-green-400' },
      magicAttack: { name: '魔法攻击', icon: '🔮', color: 'text-purple-400' },
      magicDefense: { name: '魔法防御', icon: '✨', color: 'text-indigo-400' },
      hp: { name: '生命值', icon: '❤️', color: 'text-rose-400' },
      mp: { name: '法力值', icon: '💧', color: 'text-blue-400' },
      speed: { name: '速度', icon: '💨', color: 'text-cyan-400' },
      critRate: { name: '暴击率', icon: '💥', color: 'text-amber-400' },
    };

    return (
      <div className="grid grid-cols-1 gap-2">
        {Array.from(allStats).map(stat => {
          const value1 = item1.stats?.[stat as keyof Item['stats']] || 0;
          const value2 = item2.stats?.[stat as keyof Item['stats']] || 0;
          const diff = value2 - value1;
          const info = statNames[stat] || { name: stat, icon: '📊', color: 'text-gray-400' };
          
          return (
            <div key={stat} className="flex items-center justify-between text-sm">
              <span className={`${info.color}`}>
                {info.icon} {info.name}
              </span>
              <div className="flex items-center gap-4">
                <span className="w-16 text-right text-slate-300">{value1}</span>
                <span className="w-16 text-right text-slate-300">{value2}</span>
                {diff !== 0 && (
                  <span className={`w-12 text-right ${diff > 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {diff > 0 ? '+' : ''}{diff}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const renderItemDetail = (item: Item) => (
    <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
      <div className="flex items-center gap-3 mb-3">
        <div className={`text-4xl p-2 rounded-lg bg-gradient-to-br ${RARITY_COLORS[item.rarity]}`}>
          {item.icon}
        </div>
        <div>
          <h4 className={`font-bold text-lg bg-gradient-to-r ${RARITY_COLORS[item.rarity]} bg-clip-text text-transparent`}>
            {item.nameCn}
            {(item.enhanceLevel ?? 0) > 0 && (
              <span className="text-amber-400 ml-1">+{item.enhanceLevel}</span>
            )}
          </h4>
          <p className="text-sm text-slate-400">{RARITY_NAMES[item.rarity]} · 等级 {item.level}</p>
        </div>
      </div>

      {item.stats && (
        <div className="mb-3">
          <div className="text-sm font-semibold text-slate-300 mb-2">属性加成</div>
          <div className="grid grid-cols-2 gap-2">
            {item.stats.attack && (
              <span className="text-red-400 text-sm">⚔️ 攻击力 +{item.stats.attack}</span>
            )}
            {item.stats.defense && (
              <span className="text-green-400 text-sm">🛡️ 防御力 +{item.stats.defense}</span>
            )}
            {item.stats.magicAttack && (
              <span className="text-purple-400 text-sm">🔮 魔法攻击 +{item.stats.magicAttack}</span>
            )}
            {item.stats.hp && (
              <span className="text-rose-400 text-sm">❤️ 生命值 +{item.stats.hp}</span>
            )}
            {item.stats.mp && (
              <span className="text-blue-400 text-sm">💧 法力值 +{item.stats.mp}</span>
            )}
            {item.stats.speed && (
              <span className="text-cyan-400 text-sm">💨 速度 +{item.stats.speed}</span>
            )}
          </div>
        </div>
      )}

      <p className="text-sm text-slate-400 mb-3">{item.description}</p>

      <div className="flex gap-2">
        {item.equipped ? (
          <button
            onClick={() => {
              onUnequip?.(item.slot!);
              setSelectedItem(null);
            }}
            className="flex-1 py-2 px-4 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-semibold transition-colors"
          >
            卸下
          </button>
        ) : (
          <button
            onClick={() => {
              onEquip?.(item.id);
              setSelectedItem(null);
            }}
            className="flex-1 py-2 px-4 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-semibold transition-colors"
          >
            装备
          </button>
        )}
        {(item.type === 'weapon' || item.type === 'armor') && (
          <button
            onClick={() => handleCompare(item)}
            className={`py-2 px-4 rounded-lg font-semibold transition-colors ${
              compareItem?.id === item.id
                ? 'bg-amber-600 text-white'
                : 'bg-slate-700 hover:bg-slate-600 text-white'
            }`}
          >
            {compareItem?.id === item.id ? '取消对比' : '对比'}
          </button>
        )}
        {item.type === 'consumable' && (
          <button
            onClick={() => {
              onUse?.(item.id);
              setSelectedItem(null);
            }}
            className="flex-1 py-2 px-4 bg-green-600 hover:bg-green-500 text-white rounded-lg font-semibold transition-colors"
          >
            使用
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <ModernUIPanel 
        title="背包与装备" 
        onClose={onClose}
        className="w-full max-w-7xl"
      >
        <div className="flex gap-6">
          <div className="flex-shrink-0 w-80">
            <div className="mb-4">
              <h3 className="text-lg font-bold text-slate-200 mb-3">装备栏</h3>
              <div className="relative w-full h-96 bg-slate-800/50 rounded-xl border border-slate-700/50 overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-8xl opacity-20">⚔️</div>
                  </div>
                </div>
                <div className="absolute inset-0 grid grid-cols-3 gap-2 p-4">
                  {EQUIPMENT_SLOTS.map((slot) => {
                    const item = equippedItems[slot.slot];
                    return (
                      <div
                        key={slot.slot}
                        className="flex flex-col items-center"
                        style={{
                          gridColumn: slot.position.x + 1,
                          gridRow: slot.position.y + 1,
                        }}
                      >
                        <div
                          className={`
                            w-16 h-16 rounded-xl cursor-pointer transition-all duration-200
                            flex items-center justify-center text-2xl
                            ${item 
                              ? `bg-gradient-to-br ${RARITY_COLORS[item.rarity]} p-0.5` 
                              : 'bg-slate-700/50 border-2 border-dashed border-slate-600'
                            }
                          `}
                          onClick={() => {
                            if (item) {
                              setSelectedItem(item);
                            }
                          }}
                        >
                          {item ? (
                            <div className="w-full h-full bg-slate-900/80 rounded-lg flex items-center justify-center">
                              {item.icon}
                            </div>
                          ) : (
                            <span className="text-slate-500 text-xs">{slot.name.charAt(0)}</span>
                          )}
                        </div>
                        <span className="text-xs text-slate-400 mt-1">{slot.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {selectedItem && !compareItem && renderItemDetail(selectedItem)}
            
            {selectedItem && compareItem && selectedItem.id !== compareItem.id && (
              <div className="space-y-3">
                <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
                  <h4 className="text-lg font-bold text-slate-200 mb-3">装备对比</h4>
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-center">
                      <div className={`text-3xl p-2 rounded-lg bg-gradient-to-br ${RARITY_COLORS[selectedItem.rarity]} inline-block`}>
                        {selectedItem.icon}
                      </div>
                      <p className="text-sm text-slate-300 mt-1">{selectedItem.nameCn}</p>
                    </div>
                    <div className="text-2xl text-slate-400">VS</div>
                    <div className="text-center">
                      <div className={`text-3xl p-2 rounded-lg bg-gradient-to-br ${RARITY_COLORS[compareItem.rarity]} inline-block`}>
                        {compareItem.icon}
                      </div>
                      <p className="text-sm text-slate-300 mt-1">{compareItem.nameCn}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                    <span className="w-16"></span>
                    <span className="w-16 text-right">{selectedItem.nameCn.slice(0, 4)}</span>
                    <span className="w-16 text-right">{compareItem.nameCn.slice(0, 4)}</span>
                    <span className="w-12 text-right">差值</span>
                  </div>
                  {renderStatsComparison(selectedItem, compareItem)}
                  <button
                    onClick={() => setCompareItem(null)}
                    className="w-full mt-4 py-2 px-4 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-semibold transition-colors"
                  >
                    关闭对比
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="flex-1">
            <div className="flex items-center justify-between mb-4">
              <div className="flex gap-2">
                {filterTypes.map((type) => (
                  <button
                    key={type.value}
                    onClick={() => setFilterType(type.value)}
                    className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${
                      filterType === type.value
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-700/50 text-slate-300 hover:bg-slate-600/50'
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-1 rounded-lg bg-slate-700/50 text-slate-300 text-sm border border-slate-600/50"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      按{option.label}排序
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div 
              ref={inventoryRef}
              className="grid grid-cols-6 gap-3"
            >
              {sortedItems.map((item, index) => (
                <div
                  key={item.id}
                  className={`
                    group relative cursor-pointer transition-all duration-200
                    ${selectedItem?.id === item.id ? 'ring-2 ring-blue-500 scale-105' : ''}
                    ${dragOverIndex === index ? 'ring-2 ring-amber-500 scale-105' : ''}
                    ${draggedItem?.id === item.id ? 'opacity-50' : ''}
                  `}
                  onClick={() => setSelectedItem(item)}
                  draggable
                  onDragStart={(e) => handleDragStart(e, item)}
                  onDragOver={(e) => handleDragOver(e, index)}
                  onDragEnd={handleDragEnd}
                  onDrop={(e) => handleDrop(e, index)}
                >
                  <div 
                    className={`
                      w-full aspect-square rounded-xl p-0.5 bg-gradient-to-br ${RARITY_COLORS[item.rarity]}
                      shadow-lg shadow-${RARITY_GLOW[item.rarity]}
                    `}
                  >
                    <div className="w-full h-full bg-slate-900/90 rounded-lg flex flex-col items-center justify-center relative overflow-hidden">
                      <div className="text-3xl mb-1">{item.icon}</div>
                      {item.quantity > 1 && (
                        <span className="absolute bottom-1 right-1 px-1.5 py-0.5 bg-slate-900/90 rounded text-xs font-bold text-slate-200">
                          {item.quantity}
                        </span>
                      )}
                      {item.equipped && (
                        <div className="absolute top-1 left-1 px-1 py-0.5 bg-green-600/90 rounded text-xs font-bold text-white">
                          已装备
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                  <div className="mt-1 text-center">
                    <p className="text-xs font-medium text-slate-300 truncate">{item.nameCn}</p>
                  </div>
                </div>
              ))}
              
              {Array.from({ length: Math.max(0, 36 - sortedItems.length) }).map((_, i) => (
                <div 
                  key={`empty-${i}`} 
                  className="aspect-square rounded-xl bg-slate-800/30 border-2 border-dashed border-slate-700/50"
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOverIndex(sortedItems.length + i);
                  }}
                  onDrop={() => {
                    if (draggedItem) {
                      const newItems = [...items];
                      const sourceIndex = newItems.findIndex(item => item.id === draggedItem.id);
                      if (sourceIndex !== -1) {
                        const [movedItem] = newItems.splice(sourceIndex, 1);
                        newItems.push(movedItem);
                        newItems.forEach((item, idx) => {
                          item.order = idx;
                        });
                        onReorder?.(newItems);
                      }
                    }
                    handleDragEnd();
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </ModernUIPanel>
    </div>
  );
}
