import React from 'react';

export interface TalentNode {
  id: string;
  name: string;
  nameCn: string;
  description: string;
  maxPoints: number;
  currentPoints: number;
  x: number;
  y: number;
  icon: string;
  requiredNodeId?: string;
  statBonus: Record<string, number>;
}

export interface TalentTreeConnection {
  from: string;
  to: string;
}

export interface TalentTreeData {
  id: string;
  name: string;
  nameCn: string;
  nodes: TalentNode[];
  connections: TalentTreeConnection[];
}

interface TalentTreeProps {
  talentTree: TalentTreeData;
  onAllocatePoint: (nodeId: string) => void;
  availablePoints: number;
}

export const DEFAULT_TALENT_TREE: TalentTreeData = {
  id: 'warrior',
  name: 'Warrior Talents',
  nameCn: '战士天赋',
  nodes: [
    {
      id: 'strength_1',
      name: 'Strength I',
      nameCn: '力量 I',
      description: '增加基础攻击力',
      maxPoints: 5,
      currentPoints: 0,
      x: 100,
      y: 100,
      icon: '💪',
      statBonus: { attack: 5 }
    },
    {
      id: 'defense_1',
      name: 'Defense I',
      nameCn: '防御 I',
      description: '增加基础防御力',
      maxPoints: 5,
      currentPoints: 0,
      x: 300,
      y: 100,
      icon: '🛡️',
      statBonus: { defense: 3 }
    },
    {
      id: 'crit_1',
      name: 'Critical I',
      nameCn: '暴击 I',
      description: '增加暴击率',
      maxPoints: 3,
      currentPoints: 0,
      x: 500,
      y: 100,
      requiredNodeId: 'strength_1',
      icon: '⚡',
      statBonus: { critRate: 0.02 }
    },
    {
      id: 'hp_1',
      name: 'Health I',
      nameCn: '生命 I',
      description: '增加最大生命值',
      maxPoints: 5,
      currentPoints: 0,
      x: 200,
      y: 200,
      requiredNodeId: 'defense_1',
      icon: '❤️',
      statBonus: { hp: 50 }
    },
    {
      id: 'combo_1',
      name: 'Combo I',
      nameCn: '连击 I',
      description: '增加连击伤害',
      maxPoints: 3,
      currentPoints: 0,
      x: 400,
      y: 200,
      requiredNodeId: 'crit_1',
      icon: '🔥',
      statBonus: { comboDamage: 0.05 }
    }
  ],
  connections: [
    { from: 'strength_1', to: 'crit_1' },
    { from: 'defense_1', to: 'hp_1' },
    { from: 'crit_1', to: 'combo_1' }
  ]
};

export const TalentTree: React.FC<TalentTreeProps> = ({
  talentTree,
  onAllocatePoint,
  availablePoints
}) => {
  const { nodes, connections } = talentTree;

  const isNodeUnlocked = (node: TalentNode): boolean => {
    if (!node.requiredNodeId) return true;
    const requiredNode = nodes.find(n => n.id === node.requiredNodeId);
    return requiredNode ? requiredNode.currentPoints >= requiredNode.maxPoints : false;
  };

  const canAllocateToNode = (node: TalentNode): boolean => {
    return availablePoints > 0 && 
           node.currentPoints < node.maxPoints && 
           isNodeUnlocked(node);
  };

  return (
    <div className="relative w-full h-96 bg-gray-900/50 rounded-lg border border-gray-700 overflow-hidden">
      <div className="absolute inset-0">
        <svg className="w-full h-full">
          {connections.map((conn, index) => {
            const fromNode = nodes.find(n => n.id === conn.from);
            const toNode = nodes.find(n => n.id === conn.to);
            if (!fromNode || !toNode) return null;
            
            const isActive = fromNode.currentPoints >= fromNode.maxPoints;
            
            return (
              <line
                key={index}
                x1={fromNode.x}
                y1={fromNode.y}
                x2={toNode.x}
                y2={toNode.y}
                stroke={isActive ? '#8b5cf6' : '#374151'}
                strokeWidth="3"
                className="transition-all duration-300"
              />
            );
          })}
        </svg>

        {nodes.map(node => {
          const unlocked = isNodeUnlocked(node);
          const canAllocate = canAllocateToNode(node);
          const fullyAllocated = node.currentPoints >= node.maxPoints;

          return (
            <div
              key={node.id}
              className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300 group
                ${!unlocked ? 'opacity-40 grayscale' : ''}
                ${canAllocate ? 'hover:scale-110' : ''}
              `}
              style={{ left: node.x, top: node.y }}
              onClick={() => canAllocate && onAllocatePoint(node.id)}
            >
              <div
                className={`relative w-16 h-16 rounded-full flex items-center justify-center text-2xl
                  border-4 transition-all duration-300
                  ${fullyAllocated 
                    ? 'bg-purple-900/50 border-purple-500 shadow-lg shadow-purple-500/50' 
                    : unlocked 
                      ? 'bg-gray-800/80 border-gray-600 hover:border-purple-400' 
                      : 'bg-gray-900/80 border-gray-700'
                  }
                `}
              >
                {node.icon}
                
                {node.currentPoints > 0 && (
                  <div className="absolute -bottom-1 -right-1 bg-purple-600 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                    {node.currentPoints}/{node.maxPoints}
                  </div>
                )}
              </div>

              <div className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 w-48">
                <div className="bg-gray-900 border border-gray-700 rounded-lg p-3">
                  <div className="font-bold text-purple-300">{node.nameCn}</div>
                  <div className="text-xs text-gray-400 mt-1">{node.description}</div>
                  
                  {Object.entries(node.statBonus).map(([stat, value]) => (
                    value ? (
                      <div key={stat} className="text-xs text-green-300 mt-1">
                        +{value} {stat}
                      </div>
                    ) : null
                  ))}
                  
                  {canAllocate && (
                    <div className="text-xs text-yellow-300 mt-2">
                      点击分配天赋点
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="absolute top-4 left-4 bg-gray-900/90 rounded-lg p-3 border border-gray-700">
        <div className="text-sm text-gray-300">
          可用天赋点: <span className="text-yellow-400 font-bold text-lg">{availablePoints}</span>
        </div>
      </div>
    </div>
  );
};
