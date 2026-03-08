import { useState } from 'react';
import { 
  ModernInventory, 
  ModernMap, 
  ModernSettings, 
  QuestTracker,
  QuickBar,
  SkillWheel,
  MinimapHUD,
  NotificationSystem,
  PlayerStatusHUD,
  useNotificationSystem,
  DamageNumberSystem,
  useDamageNumbers,
  TargetSelectorHUD,
  ChatSystemHUD,
  SkillCooldownIndicator
} from './components';

const demoItems = [
  { id: 'item1', name: 'Iron Sword', nameCn: '铁剑', type: 'weapon', rarity: 'common', level: 1, description: '普通的铁剑', icon: '🗡️', quantity: 1, equipped: false, slot: 'weapon', stats: { attack: 15 } },
  { id: 'item2', name: 'Steel Shield', nameCn: '钢盾', type: 'armor', rarity: 'uncommon', level: 5, description: '坚固的钢盾', icon: '🛡️', quantity: 1, equipped: false, slot: 'offhand', stats: { defense: 20 } },
  { id: 'item3', name: 'Healing Potion', nameCn: '治疗药水', type: 'consumable', rarity: 'common', level: 1, description: '恢复50点生命', icon: '💊', quantity: 10 },
  { id: 'item4', name: 'Mana Potion', nameCn: '法力药水', type: 'consumable', rarity: 'common', level: 1, description: '恢复30点法力', icon: '🧪', quantity: 5 },
  { id: 'item5', name: 'Dragon Scale Armor', nameCn: '龙鳞甲', type: 'armor', rarity: 'epic', level: 20, description: '传说中的龙鳞锻造', icon: '🐉', quantity: 1, equipped: false, slot: 'chest', stats: { defense: 100, hp: 200 } },
];

const demoEquipped = {
  weapon: { id: 'eq1', name: 'Steel Sword', nameCn: '钢剑', type: 'weapon', rarity: 'rare', level: 10, description: '锋利的钢剑', icon: '⚔️', quantity: 1, equipped: true, slot: 'weapon', stats: { attack: 35 }, enhanceLevel: 3 },
  chest: { id: 'eq2', name: 'Chain Mail', nameCn: '锁子甲', type: 'armor', rarity: 'uncommon', level: 8, description: '可靠的锁子甲', icon: '🛡️', quantity: 1, equipped: true, slot: 'chest', stats: { defense: 25 } },
};

const demoSettings = {
  graphicsQuality: 'medium' as const,
  resolution: '1080p' as const,
  fpsLimit: 60 as const,
  masterVolume: 0.7,
  musicVolume: 0.5,
  sfxVolume: 0.7,
  ambientVolume: 0.4,
  showDamageNumbers: true,
  showMinimap: true,
  showQuestTracker: true,
  touchControlsEnabled: false,
  language: 'zh-CN' as const,
  cameraShake: true,
  motionBlur: false,
  antiAliasing: true,
  showFPS: false,
};

const demoEntities = [
  { id: 'e1', type: 'npc' as const, position: { x: 55, y: 60 }, name: '商人' },
  { id: 'e2', type: 'enemy' as const, position: { x: 45, y: 55 }, name: '哥布林' },
  { id: 'e3', type: 'poi' as const, position: { x: 60, y: 65 }, name: '宝箱' },
  { id: 'e4', type: 'party' as const, position: { x: 52, y: 58 }, name: '队友' },
];

const demoTarget = {
  name: '哥布林战士',
  level: 15,
  hp: 850,
  maxHp: 1000,
  type: 'enemy' as const,
  buffs: [
    { icon: '🛡️', name: '护盾', duration: 30 },
    { icon: '⚔️', name: '狂暴', duration: 15 }
  ]
};

const demoChatMessages = [
  { id: '1', sender: '系统', content: '欢迎来到艾瑟兰大陆！', channel: 'system' as const, timestamp: Date.now() - 60000 },
  { id: '2', sender: '勇者小明', content: '有人组队打副本吗？', channel: 'world' as const, timestamp: Date.now() - 30000, senderLevel: 25 },
  { id: '3', sender: '剑圣', content: '我来！', channel: 'world' as const, timestamp: Date.now() - 15000, senderLevel: 30 },
];

const demoSkillCooldowns = [
  { id: 's1', name: '剑击', icon: '⚔️', maxCooldown: 5, currentCooldown: 0 },
  { id: 's2', name: '火球术', icon: '🔥', maxCooldown: 10, currentCooldown: 7 },
  { id: 's3', name: '治愈术', icon: '💚', maxCooldown: 15, currentCooldown: 0 },
  { id: 's4', name: '闪电', icon: '⚡', maxCooldown: 20, currentCooldown: 12 },
  { id: 's5', name: '护盾', icon: '🛡️', maxCooldown: 30, currentCooldown: 5 },
];

export function UIDemo() {
  const [showInventory, setShowInventory] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [questTrackerCollapsed, setQuestTrackerCollapsed] = useState(false);
  const [minimapExpanded, setMinimapExpanded] = useState(false);
  const [chatCollapsed, setChatCollapsed] = useState(false);
  const [showTarget, setShowTarget] = useState(true);
  
  const { notifications, addNotification, dismissNotification } = useNotificationSystem();
  const { numbers: damageNumbers, addDamageNumber } = useDamageNumbers();
  const [chatMessages, setChatMessages] = useState(demoChatMessages);

  const handleTestNotification = (type: 'success' | 'warning' | 'error' | 'info' | 'quest' | 'loot' | 'levelup') => {
    const messages = {
      success: '操作成功！',
      warning: '警告：生命值过低！',
      error: '错误：无法连接服务器',
      info: '提示：双击可以快速装备',
      quest: '新任务：击败哥布林王',
      loot: '获得：传说之剑 x1',
      levelup: '恭喜升级到 10 级！'
    };
    addNotification(messages[type], type, 5000);
  };

  const handleTestDamage = () => {
    const types: ('damage' | 'heal' | 'crit' | 'miss' | 'exp' | 'gold')[] = ['damage', 'heal', 'crit', 'exp', 'gold'];
    const randomType = types[Math.floor(Math.random() * types.length)];
    const value = randomType === 'crit' ? Math.floor(Math.random() * 500) + 100 : Math.floor(Math.random() * 100) + 10;
    addDamageNumber(value, randomType, { x: Math.random() * 400 + 200, y: Math.random() * 200 + 200 });
  };

  const handleSendChat = (message: string, channel: 'world' | 'faction' | 'zone' | 'guild' | 'party' | 'system' | 'whisper') => {
    setChatMessages(prev => [...prev, {
      id: Date.now().toString(),
      sender: '我',
      content: message,
      channel,
      timestamp: Date.now(),
      senderLevel: 20
    }]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      <div className="absolute top-4 left-4 z-40">
        <PlayerStatusHUD
          hp={750}
          maxHp={1000}
          mp={300}
          maxMp={500}
          exp={2450}
          expToNext={5000}
          level={15}
          playerName="艾瑟兰勇士"
        />
      </div>

      <div className="absolute top-4 right-4 z-40">
        <MinimapHUD
          playerPosition={{ x: 50, y: 60 }}
          playerRotation={45}
          entities={demoEntities}
          zoneName="星落村"
          expanded={minimapExpanded}
          onToggleExpand={() => setMinimapExpanded(!minimapExpanded)}
        />
      </div>

      <div className="absolute top-44 right-4 z-40">
        <QuestTracker
          collapsed={questTrackerCollapsed}
          onToggleCollapse={() => setQuestTrackerCollapsed(!questTrackerCollapsed)}
        />
      </div>

      {showTarget && (
        <TargetSelectorHUD
          target={demoTarget}
          onSelect={() => setShowTarget(false)}
          position="top"
        />
      )}

      <NotificationSystem
        notifications={notifications}
        onDismiss={dismissNotification}
        position="top-center"
      />

      <DamageNumberSystem numbers={damageNumbers} />

      <div className="absolute bottom-24 left-4 z-40">
        <ChatSystemHUD
          messages={chatMessages}
          onSend={handleSendChat}
          collapsed={chatCollapsed}
          onToggleCollapse={() => setChatCollapsed(!chatCollapsed)}
        />
      </div>

      <div className="absolute bottom-24 right-4 z-40">
        <SkillCooldownIndicator skills={demoSkillCooldowns} />
      </div>

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-40">
        <QuickBar />
      </div>

      <div className="max-w-7xl mx-auto p-8 pt-32 pb-32">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">🎮 现代化游戏UI展示</h1>
          <p className="text-slate-400 text-lg">仿效热门游戏的UI设计</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <button
            onClick={() => setShowInventory(true)}
            className="p-6 bg-gradient-to-br from-blue-600/20 to-purple-600/20 border border-blue-500/30 rounded-2xl hover:from-blue-600/30 hover:to-purple-600/30 transition-all group"
          >
            <div className="text-4xl mb-3">🎒</div>
            <h3 className="text-xl font-bold text-white mb-2">背包系统</h3>
            <p className="text-slate-400 text-sm">装备栏、物品筛选、排序、详细信息</p>
          </button>

          <button
            onClick={() => setShowMap(true)}
            className="p-6 bg-gradient-to-br from-green-600/20 to-emerald-600/20 border border-green-500/30 rounded-2xl hover:from-green-600/30 hover:to-emerald-600/30 transition-all group"
          >
            <div className="text-4xl mb-3">🗺️</div>
            <h3 className="text-xl font-bold text-white mb-2">世界地图</h3>
            <p className="text-slate-400 text-sm">区域导航、标记系统、缩放控制</p>
          </button>

          <button
            onClick={() => setShowSettings(true)}
            className="p-6 bg-gradient-to-br from-amber-600/20 to-orange-600/20 border border-amber-500/30 rounded-2xl hover:from-amber-600/30 hover:to-orange-600/30 transition-all group"
          >
            <div className="text-4xl mb-3">⚙️</div>
            <h3 className="text-xl font-bold text-white mb-2">设置界面</h3>
            <p className="text-slate-400 text-sm">画面、音效、控制、游戏玩法设置</p>
          </button>
        </div>

        <div className="text-center mb-6 mt-12">
          <h2 className="text-2xl font-bold text-white mb-4">🔔 通知系统测试</h2>
          <p className="text-slate-400 mb-6">点击按钮测试不同类型的通知</p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <button onClick={() => handleTestNotification('success')} className="px-4 py-2 rounded-lg bg-green-600/30 border border-green-500/50 text-green-300 hover:bg-green-600/40 transition-all">成功通知</button>
          <button onClick={() => handleTestNotification('warning')} className="px-4 py-2 rounded-lg bg-yellow-600/30 border border-yellow-500/50 text-yellow-300 hover:bg-yellow-600/40 transition-all">警告通知</button>
          <button onClick={() => handleTestNotification('error')} className="px-4 py-2 rounded-lg bg-red-600/30 border border-red-500/50 text-red-300 hover:bg-red-600/40 transition-all">错误通知</button>
          <button onClick={() => handleTestNotification('info')} className="px-4 py-2 rounded-lg bg-blue-600/30 border border-blue-500/50 text-blue-300 hover:bg-blue-600/40 transition-all">信息通知</button>
          <button onClick={() => handleTestNotification('quest')} className="px-4 py-2 rounded-lg bg-amber-600/30 border border-amber-500/50 text-amber-300 hover:bg-amber-600/40 transition-all">任务通知</button>
          <button onClick={() => handleTestNotification('loot')} className="px-4 py-2 rounded-lg bg-purple-600/30 border border-purple-500/50 text-purple-300 hover:bg-purple-600/40 transition-all">战利品通知</button>
          <button onClick={() => handleTestNotification('levelup')} className="px-4 py-2 rounded-lg bg-cyan-600/30 border border-cyan-500/50 text-cyan-300 hover:bg-cyan-600/40 transition-all">升级通知</button>
        </div>

        <div className="text-center mb-6 mt-12">
          <h2 className="text-2xl font-bold text-white mb-4">💥 伤害数字测试</h2>
          <p className="text-slate-400 mb-6">点击按钮测试伤害数字显示</p>
        </div>

        <div className="flex justify-center gap-4 mb-12">
          <button onClick={handleTestDamage} className="px-6 py-3 rounded-lg bg-red-600/30 border border-red-500/50 text-red-300 hover:bg-red-600/40 transition-all">
            随机伤害数字
          </button>
          <button onClick={() => setShowTarget(!showTarget)} className="px-6 py-3 rounded-lg bg-blue-600/30 border border-blue-500/50 text-blue-300 hover:bg-blue-600/40 transition-all">
            {showTarget ? '隐藏目标' : '显示目标'}
          </button>
        </div>

        <div className="text-center mb-6 mt-12">
          <h2 className="text-2xl font-bold text-white mb-4">⚔️ 技能轮盘</h2>
          <p className="text-slate-400 mb-6">点击打开技能轮盘选择器</p>
        </div>

        <div className="flex justify-center mb-12">
          <SkillWheel />
        </div>
      </div>

      {showInventory && (
        <ModernInventory
          items={demoItems}
          equippedItems={demoEquipped}
          onClose={() => setShowInventory(false)}
          onEquip={(id) => console.log('Equip:', id)}
          onUnequip={(slot) => console.log('Unequip:', slot)}
          onUse={(id) => console.log('Use:', id)}
        />
      )}

      {showMap && (
        <ModernMap
          currentZone="starfall_village"
          playerPosition={{ x: 50, y: 60 }}
          onClose={() => setShowMap(false)}
          onZoneSelect={(zone) => console.log('Go to:', zone)}
        />
      )}

      {showSettings && (
        <ModernSettings
          settings={demoSettings}
          onUpdate={(newSettings) => console.log('Settings:', newSettings)}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  );
}
