import React, { useState } from 'react';

export interface CultivationRealm {
  id: string;
  name: string;
  nameCn: string;
  level: number;
  expRequired: number;
  bonuses: {
    hp: number;
    mp: number;
    attack: number;
    defense: number;
    speed: number;
  };
  breakthroughItems: string[];
  breakthroughSuccessRate: number;
  description: string;
}

export interface CultivationTechnique {
  id: string;
  name: string;
  nameCn: string;
  type: 'internal' | 'external' | 'special';
  grade: 'mortal' | 'earth' | 'heaven' | 'immortal';
  effects: {
    stat: string;
    bonus: number;
  }[];
  requirements: {
    realm?: string;
    level?: number;
  };
  expPerTick: number;
  description: string;
}

export interface PillRecipe {
  id: string;
  name: string;
  nameCn: string;
  grade: 'mortal' | 'earth' | 'heaven' | 'immortal';
  ingredients: {
    itemId: string;
    itemName: string;
    quantity: number;
  }[];
  result: {
    itemId: string;
    itemName: string;
    quantity: number;
  };
  successRate: number;
  requiredAlchemyLevel: number;
  description: string;
}

export interface Formation {
  id: string;
  name: string;
  nameCn: string;
  type: 'attack' | 'defense' | 'support' | 'special';
  grade: 'mortal' | 'earth' | 'heaven' | 'immortal';
  effects: {
    type: string;
    value: number;
    duration?: number;
  }[];
  requirements: {
    members: number;
    level?: number;
  };
  description: string;
}

const CULTIVATION_REALMS: CultivationRealm[] = [
  { id: 'qi_refining', name: 'Qi Refining', nameCn: '炼气期', level: 1, expRequired: 1000, bonuses: { hp: 100, mp: 50, attack: 10, defense: 5, speed: 5 }, breakthroughItems: ['筑基丹'], breakthroughSuccessRate: 0.9, description: '修仙第一步，引气入体' },
  { id: 'foundation', name: 'Foundation Building', nameCn: '筑基期', level: 2, expRequired: 5000, bonuses: { hp: 300, mp: 150, attack: 30, defense: 15, speed: 10 }, breakthroughItems: ['金丹丹'], breakthroughSuccessRate: 0.7, description: '筑基固本，为金丹做准备' },
  { id: 'golden_core', name: 'Golden Core', nameCn: '金丹期', level: 3, expRequired: 20000, bonuses: { hp: 800, mp: 400, attack: 80, defense: 40, speed: 20 }, breakthroughItems: ['元婴丹'], breakthroughSuccessRate: 0.5, description: '金丹大成，寿元大增' },
  { id: 'nascent_soul', name: 'Nascent Soul', nameCn: '元婴期', level: 4, expRequired: 100000, bonuses: { hp: 2000, mp: 1000, attack: 200, defense: 100, speed: 40 }, breakthroughItems: ['化神丹'], breakthroughSuccessRate: 0.3, description: '元婴出窍，神游太虚' },
  { id: 'deity_transformation', name: 'Deity Transformation', nameCn: '化神期', level: 5, expRequired: 500000, bonuses: { hp: 5000, mp: 2500, attack: 500, defense: 250, speed: 80 }, breakthroughItems: ['炼虚丹'], breakthroughSuccessRate: 0.2, description: '化神返虚，与天地合一' },
  { id: 'void_refining', name: 'Void Refining', nameCn: '炼虚期', level: 6, expRequired: 2000000, bonuses: { hp: 12000, mp: 6000, attack: 1200, defense: 600, speed: 150 }, breakthroughItems: ['合体丹'], breakthroughSuccessRate: 0.15, description: '炼虚合道，参悟天地法则' },
  { id: 'body_integration', name: 'Body Integration', nameCn: '合体期', level: 7, expRequired: 10000000, bonuses: { hp: 30000, mp: 15000, attack: 3000, defense: 1500, speed: 300 }, breakthroughItems: ['大乘丹'], breakthroughSuccessRate: 0.1, description: '身心合一，道法自然' },
  { id: 'mahayana', name: 'Mahayana', nameCn: '大乘期', level: 8, expRequired: 50000000, bonuses: { hp: 80000, mp: 40000, attack: 8000, defense: 4000, speed: 600 }, breakthroughItems: ['渡劫丹'], breakthroughSuccessRate: 0.05, description: '大乘圆满，渡劫在即' },
  { id: 'tribulation', name: 'Tribulation Crossing', nameCn: '渡劫期', level: 9, expRequired: 200000000, bonuses: { hp: 200000, mp: 100000, attack: 20000, defense: 10000, speed: 1200 }, breakthroughItems: ['飞升丹'], breakthroughSuccessRate: 0.02, description: '渡劫飞升，白日飞升' },
  { id: 'immortal', name: 'True Immortal', nameCn: '飞升境', level: 10, expRequired: 0, bonuses: { hp: 500000, mp: 250000, attack: 50000, defense: 25000, speed: 3000 }, breakthroughItems: [], breakthroughSuccessRate: 1, description: '飞升成仙，超脱凡尘' }
];

const CULTIVATION_TECHNIQUES: CultivationTechnique[] = [
  { id: 'basic_qi', name: 'Basic Qi Gathering', nameCn: '基础引气诀', type: 'internal', grade: 'mortal', effects: [{ stat: 'max_mp', bonus: 50 }], requirements: {}, expPerTick: 10, description: '最基础的修炼功法' },
  { id: 'azure_cloud', name: 'Azure Cloud Scripture', nameCn: '青云诀', type: 'internal', grade: 'earth', effects: [{ stat: 'max_mp', bonus: 200 }, { stat: 'magic_attack', bonus: 50 }], requirements: { realm: 'foundation' }, expPerTick: 50, description: '青云门镇派功法' },
  { id: 'tai_chi', name: 'Tai Chi Heart Sutra', nameCn: '太极心经', type: 'internal', grade: 'heaven', effects: [{ stat: 'max_hp', bonus: 500 }, { stat: 'defense', bonus: 100 }], requirements: { realm: 'golden_core' }, expPerTick: 100, description: '道家至高心法' },
  { id: 'sword_intent', name: 'Heavenly Sword Art', nameCn: '天剑诀', type: 'external', grade: 'earth', effects: [{ stat: 'attack', bonus: 150 }], requirements: { level: 20 }, expPerTick: 40, description: '剑修必修功法' },
  { id: 'body_refining', name: 'Diamond Body', nameCn: '金刚不坏体', type: 'external', grade: 'heaven', effects: [{ stat: 'max_hp', bonus: 1000 }, { stat: 'defense', bonus: 200 }], requirements: { realm: 'foundation' }, expPerTick: 80, description: '佛门护体神功' },
  { id: 'soul_cultivation', name: 'Soul Refining Art', nameCn: '炼魂术', type: 'special', grade: 'immortal', effects: [{ stat: 'spirit', bonus: 500 }], requirements: { realm: 'nascent_soul' }, expPerTick: 200, description: '专修神魂的无上秘术' }
];

const PILL_RECIPES: PillRecipe[] = [
  { id: 'healing_pill', name: 'Healing Pill', nameCn: '疗伤丹', grade: 'mortal', ingredients: [{ itemId: 'spirit_grass', itemName: '灵草', quantity: 3 }, { itemId: 'ginseng', itemName: '人参', quantity: 1 }], result: { itemId: 'healing_pill', itemName: '疗伤丹', quantity: 1 }, successRate: 0.9, requiredAlchemyLevel: 1, description: '恢复生命值' },
  { id: 'mana_pill', name: 'Mana Pill', nameCn: '回气丹', grade: 'mortal', ingredients: [{ itemId: 'spirit_grass', itemName: '灵草', quantity: 2 }, { itemId: 'moon_flower', itemName: '月华花', quantity: 1 }], result: { itemId: 'mana_pill', itemName: '回气丹', quantity: 1 }, successRate: 0.85, requiredAlchemyLevel: 1, description: '恢复法力值' },
  { id: 'foundation_pill', name: 'Foundation Pill', nameCn: '筑基丹', grade: 'earth', ingredients: [{ itemId: 'spirit_stone', itemName: '灵石', quantity: 10 }, { itemId: 'dragon_grass', itemName: '龙须草', quantity: 5 }, { itemId: 'heaven_essence', itemName: '天精', quantity: 1 }], result: { itemId: 'foundation_pill', itemName: '筑基丹', quantity: 1 }, successRate: 0.6, requiredAlchemyLevel: 3, description: '辅助筑基突破' },
  { id: 'golden_core_pill', name: 'Golden Core Pill', nameCn: '金丹丹', grade: 'earth', ingredients: [{ itemId: 'spirit_stone', itemName: '灵石', quantity: 50 }, { itemId: 'phoenix_grass', itemName: '凤血草', quantity: 3 }, { itemId: 'heaven_essence', itemName: '天精', quantity: 5 }], result: { itemId: 'golden_core_pill', itemName: '金丹丹', quantity: 1 }, successRate: 0.4, requiredAlchemyLevel: 5, description: '辅助金丹突破' },
  { id: 'immortal_pill', name: 'Immortal Ascension Pill', nameCn: '飞升丹', grade: 'immortal', ingredients: [{ itemId: 'immortal_essence', itemName: '仙精', quantity: 100 }, { itemId: 'dragon_blood', itemName: '真龙之血', quantity: 10 }, { itemId: 'phoenix_feather', itemName: '凤凰羽', quantity: 5 }], result: { itemId: 'immortal_pill', itemName: '飞升丹', quantity: 1 }, successRate: 0.1, requiredAlchemyLevel: 10, description: '辅助飞升成仙' }
];

const FORMATIONS: Formation[] = [
  { id: 'sword_formation', name: 'Seven Star Sword Formation', nameCn: '七星剑阵', type: 'attack', grade: 'earth', effects: [{ type: 'attack_bonus', value: 50, duration: 300 }], requirements: { members: 7, level: 30 }, description: '七人合击，威力倍增' },
  { id: 'turtle_formation', name: 'Black Tortoise Formation', nameCn: '玄武阵', type: 'defense', grade: 'earth', effects: [{ type: 'defense_bonus', value: 100, duration: 300 }], requirements: { members: 5, level: 25 }, description: '坚如磐石，固若金汤' },
  { id: 'phoenix_formation', name: 'Phoenix Nirvana Formation', nameCn: '凤凰涅槃阵', type: 'support', grade: 'heaven', effects: [{ type: 'hp_regen', value: 100, duration: 600 }], requirements: { members: 9, level: 50 }, description: '浴火重生，生生不息' },
  { id: 'dragon_formation', name: 'Nine Dragon Formation', nameCn: '九龙阵', type: 'special', grade: 'immortal', effects: [{ type: 'all_bonus', value: 200, duration: 180 }], requirements: { members: 9, level: 80 }, description: '九龙护体，天下无敌' }
];

export const CultivationPanel: React.FC<{
  currentRealm: string;
  cultivationExp: number;
  techniques: CultivationTechnique[];
  onBreakthrough: () => void;
  onCultivate: (techniqueId: string) => void;
}> = ({ currentRealm, cultivationExp, techniques, onBreakthrough, onCultivate }) => {
  const realmIndex = CULTIVATION_REALMS.findIndex(r => r.id === currentRealm);
  const currentRealmData = CULTIVATION_REALMS[realmIndex];
  const nextRealm = CULTIVATION_REALMS[realmIndex + 1];
  const expProgress = nextRealm ? (cultivationExp / nextRealm.expRequired) * 100 : 100;

  return (
    <div className="space-y-4">
      <div className="p-4 rounded bg-gradient-to-r from-purple-900/30 to-blue-900/30 border border-purple-500/30">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-bold text-lg text-purple-300">当前境界</h3>
          <span className="text-2xl font-bold text-yellow-400">{currentRealmData?.nameCn}</span>
        </div>
        <p className="text-sm text-gray-400 mb-2">{currentRealmData?.description}</p>
        
        {nextRealm && (
          <>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs text-gray-400">突破进度</span>
              <div className="flex-1 h-3 bg-gray-800 rounded overflow-hidden">
                <div className="h-full bg-gradient-to-r from-purple-500 to-blue-500" style={{ width: `${expProgress}%` }} />
              </div>
              <span className="text-xs text-gray-400">{cultivationExp}/{nextRealm.expRequired}</span>
            </div>
            
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="text-gray-400">突破成功率: <span className="text-green-400">{(nextRealm.breakthroughSuccessRate * 100).toFixed(0)}%</span></span>
              <span className="text-gray-400">需要物品: <span className="text-yellow-400">{nextRealm.breakthroughItems.join(', ')}</span></span>
            </div>
            
            <button
              className="w-full py-2 rounded bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold"
              onClick={onBreakthrough}
              disabled={cultivationExp < nextRealm.expRequired}
            >
              {cultivationExp >= nextRealm.expRequired ? '尝试突破' : '修炼中...'}
            </button>
          </>
        )}
      </div>

      <div className="p-4 rounded bg-gray-800/50 border border-gray-700">
        <h3 className="font-bold text-sm text-gray-300 mb-3">修炼功法</h3>
        <div className="space-y-2">
          {techniques.map(tech => {
            const gradeColors: Record<string, string> = {
              mortal: '#9ca3af',
              earth: '#4ade80',
              heaven: '#60a5fa',
              immortal: '#fbbf24'
            };
            
            return (
              <div key={tech.id} className="p-2 rounded bg-gray-900/50 border border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-bold" style={{ color: gradeColors[tech.grade] }}>{tech.nameCn}</span>
                    <span className="text-xs text-gray-400 ml-2">{tech.type === 'internal' ? '内功' : tech.type === 'external' ? '外功' : '特殊'}</span>
                  </div>
                  <button
                    className="px-3 py-1 rounded bg-purple-600/50 hover:bg-purple-600/70 text-xs"
                    onClick={() => onCultivate(tech.id)}
                  >
                    修炼
                  </button>
                </div>
                <p className="text-xs text-gray-400 mt-1">{tech.description}</p>
                <div className="flex gap-2 mt-1 text-xs">
                  {tech.effects.map((e, i) => (
                    <span key={i} className="text-green-400">+{e.bonus} {e.stat}</span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const AlchemyPanel: React.FC<{
  alchemyLevel: number;
  recipes: PillRecipe[];
  inventory: { [itemId: string]: number };
  onCraft: (recipeId: string) => void;
}> = ({ alchemyLevel, recipes, inventory, onCraft }) => {
  const [selectedRecipe, setSelectedRecipe] = useState<PillRecipe | null>(null);

  const canCraft = (recipe: PillRecipe) => {
    if (alchemyLevel < recipe.requiredAlchemyLevel) return false;
    return recipe.ingredients.every(ing => (inventory[ing.itemId] || 0) >= ing.quantity);
  };

  return (
    <div className="flex gap-4">
      <div className="w-1/2 space-y-2">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-bold text-sm text-gray-300">丹方列表</h3>
          <span className="text-xs text-purple-400">炼丹等级: {alchemyLevel}</span>
        </div>
        
        {recipes.map(recipe => {
          const gradeColors: Record<string, string> = {
            mortal: '#9ca3af',
            earth: '#4ade80',
            heaven: '#60a5fa',
            immortal: '#fbbf24'
          };
          const craftable = canCraft(recipe);
          
          return (
            <div
              key={recipe.id}
              className={`p-2 rounded border cursor-pointer transition-all ${
                selectedRecipe?.id === recipe.id
                  ? 'bg-purple-900/30 border-purple-500'
                  : craftable
                    ? 'bg-gray-800/50 border-gray-600 hover:border-purple-500/50'
                    : 'bg-gray-900/50 border-gray-800 opacity-50'
              }`}
              onClick={() => setSelectedRecipe(recipe)}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold" style={{ color: gradeColors[recipe.grade] }}>{recipe.nameCn}</span>
                {craftable && <span className="text-xs text-green-400">可炼制</span>}
              </div>
              <p className="text-xs text-gray-400">{recipe.description}</p>
            </div>
          );
        })}
      </div>

      <div className="w-1/2 p-4 rounded bg-gray-800/50 border border-gray-700">
        {selectedRecipe ? (
          <div>
            <h4 className="font-bold text-lg text-white mb-2">{selectedRecipe.nameCn}</h4>
            <p className="text-sm text-gray-400 mb-4">{selectedRecipe.description}</p>
            
            <div className="mb-4">
              <h5 className="text-xs text-gray-400 mb-2">所需材料:</h5>
              <div className="space-y-1">
                {selectedRecipe.ingredients.map(ing => {
                  const hasEnough = (inventory[ing.itemId] || 0) >= ing.quantity;
                  return (
                    <div key={ing.itemId} className="flex items-center justify-between text-sm">
                      <span className="text-gray-300">{ing.itemName}</span>
                      <span className={hasEnough ? 'text-green-400' : 'text-red-400'}>
                        {inventory[ing.itemId] || 0}/{ing.quantity}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between mb-4">
              <span className="text-xs text-gray-400">成功率: <span className="text-yellow-400">{(selectedRecipe.successRate * 100).toFixed(0)}%</span></span>
              <span className="text-xs text-gray-400">需要等级: <span className="text-blue-400">{selectedRecipe.requiredAlchemyLevel}</span></span>
            </div>

            <button
              className={`w-full py-2 rounded font-bold ${
                canCraft(selectedRecipe)
                  ? 'bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-500 hover:to-blue-500 text-white'
                  : 'bg-gray-700 text-gray-500 cursor-not-allowed'
              }`}
              onClick={() => onCraft(selectedRecipe.id)}
              disabled={!canCraft(selectedRecipe)}
            >
              {canCraft(selectedRecipe) ? '开始炼丹' : '材料不足'}
            </button>
          </div>
        ) : (
          <div className="text-center text-gray-500 py-8">
            选择一个丹方查看详情
          </div>
        )}
      </div>
    </div>
  );
};

export const FormationPanel: React.FC<{
  formations: Formation[];
  partyMembers: number;
  playerLevel: number;
  onActivate: (formationId: string) => void;
}> = ({ formations, partyMembers, playerLevel, onActivate }) => {
  return (
    <div className="space-y-3">
      <h3 className="font-bold text-sm text-gray-300 mb-2">阵法列表</h3>
      
      {formations.map(formation => {
        const gradeColors: Record<string, string> = {
          mortal: '#9ca3af',
          earth: '#4ade80',
          heaven: '#60a5fa',
          immortal: '#fbbf24'
        };
        
        const canUse = partyMembers >= formation.requirements.members && 
          (!formation.requirements.level || playerLevel >= formation.requirements.level);
        
        return (
          <div
            key={formation.id}
            className={`p-3 rounded border ${canUse ? 'bg-gray-800/50 border-gray-600' : 'bg-gray-900/50 border-gray-800 opacity-50'}`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold" style={{ color: gradeColors[formation.grade] }}>{formation.nameCn}</span>
              <span className="text-xs text-gray-400">
                {formation.type === 'attack' ? '攻击' : formation.type === 'defense' ? '防御' : formation.type === 'support' ? '辅助' : '特殊'}
              </span>
            </div>
            
            <p className="text-xs text-gray-400 mb-2">{formation.description}</p>
            
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="text-gray-400">需要人数: <span className={partyMembers >= formation.requirements.members ? 'text-green-400' : 'text-red-400'}>{formation.requirements.members}人</span></span>
              {formation.requirements.level && (
                <span className="text-gray-400">需要等级: <span className={playerLevel >= formation.requirements.level ? 'text-green-400' : 'text-red-400'}>Lv.{formation.requirements.level}</span></span>
              )}
            </div>
            
            <div className="flex gap-2 mb-2">
              {formation.effects.map((e, i) => (
                <span key={i} className="text-xs px-2 py-1 rounded bg-gray-700 text-green-400">
                  +{e.value} {e.type}
                </span>
              ))}
            </div>
            
            <button
              className={`w-full py-1 rounded text-sm ${
                canUse
                  ? 'bg-purple-600/50 hover:bg-purple-600/70 text-white'
                  : 'bg-gray-700 text-gray-500 cursor-not-allowed'
              }`}
              onClick={() => onActivate(formation.id)}
              disabled={!canUse}
            >
              {canUse ? '激活阵法' : '条件不足'}
            </button>
          </div>
        );
      })}
    </div>
  );
};

export const SectPanel: React.FC<{
  sectInfo: {
    id: string;
    name: string;
    nameCn: string;
    level: number;
    contribution: number;
    rank: string;
  } | null;
  availableSects: {
    id: string;
    name: string;
    nameCn: string;
    description: string;
    requirements: { level: number; realm: string };
  }[];
  onJoin: (sectId: string) => void;
  onLeave: () => void;
  onContribute: (amount: number) => void;
}> = ({ sectInfo, availableSects, onJoin, onLeave, onContribute }) => {
  const [contributionAmount, setContributionAmount] = useState(100);

  return (
    <div className="space-y-4">
      {sectInfo ? (
        <div className="p-4 rounded bg-gradient-to-r from-yellow-900/30 to-orange-900/30 border border-yellow-500/30">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-bold text-lg text-yellow-300">{sectInfo.nameCn}</h3>
            <span className="text-sm text-gray-400">门派等级: {sectInfo.level}</span>
          </div>
          
          <div className="flex items-center gap-4 mb-4">
            <span className="text-sm text-gray-400">职位: <span className="text-yellow-400">{sectInfo.rank}</span></span>
            <span className="text-sm text-gray-400">贡献: <span className="text-blue-400">{sectInfo.contribution}</span></span>
          </div>
          
          <div className="flex gap-2 mb-2">
            <input
              type="number"
              className="flex-1 p-2 rounded bg-gray-800 border border-gray-600 text-white"
              value={contributionAmount}
              onChange={e => setContributionAmount(parseInt(e.target.value) || 0)}
              min={10}
            />
            <button
              className="px-4 py-2 rounded bg-blue-600/50 hover:bg-blue-600/70 text-white"
              onClick={() => onContribute(contributionAmount)}
            >
              捐献
            </button>
          </div>
          
          <button
            className="w-full py-2 rounded bg-red-600/50 hover:bg-red-600/70 text-white text-sm"
            onClick={onLeave}
          >
            退出门派
          </button>
        </div>
      ) : (
        <div>
          <h3 className="font-bold text-sm text-gray-300 mb-3">可加入的门派</h3>
          <div className="space-y-2">
            {availableSects.map(sect => (
              <div key={sect.id} className="p-3 rounded bg-gray-800/50 border border-gray-600">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-white">{sect.nameCn}</span>
                  <button
                    className="px-3 py-1 rounded bg-yellow-600/50 hover:bg-yellow-600/70 text-xs"
                    onClick={() => onJoin(sect.id)}
                  >
                    加入
                  </button>
                </div>
                <p className="text-xs text-gray-400">{sect.description}</p>
                <div className="flex gap-2 mt-1 text-xs text-gray-400">
                  <span>需要等级: {sect.requirements.level}</span>
                  <span>需要境界: {sect.requirements.realm}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default {
  CultivationPanel,
  AlchemyPanel,
  FormationPanel,
  SectPanel,
  CULTIVATION_REALMS,
  CULTIVATION_TECHNIQUES,
  PILL_RECIPES,
  FORMATIONS
};
