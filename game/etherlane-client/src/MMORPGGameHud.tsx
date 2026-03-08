import { useState, useEffect } from 'react';
import {
  QuestTrackerHUD,
  PlayerStatsHUD,
  PartyHUD,
  BuffBar,
  CombatLogHUD,
  MountHUD,
  TutorialGuide,
  LoginBackground
} from './components';

interface QuestObjective {
  id: string;
  description: string;
  current: number;
  required: number;
  completed: boolean;
}

interface Quest {
  id: string;
  name: string;
  nameCn: string;
  type: 'main' | 'side' | 'faction' | 'daily';
  level: number;
  objectives: QuestObjective[];
  rewards: { exp: number; gold: number; items?: string[] };
  isTracked: boolean;
  active: boolean;
  completed: boolean;
}

interface Buff {
  id: string;
  name: string;
  nameCn: string;
  icon: string;
  type: 'buff' | 'debuff';
  duration: number;
  maxDuration: number;
  stacks: number;
}

interface PartyMember {
  id: string;
  name: string;
  level: number;
  class: string;
  hp: number;
  maxHp: number;
  mp: number;
  maxMp: number;
  isLeader: boolean;
  isOnline: boolean;
}

interface CombatLog {
  id: string;
  type: 'damage' | 'heal' | 'crit' | 'miss' | 'info';
  text: string;
  timestamp: number;
}

const sampleQuests: Quest[] = [
  {
    id: 'q1',
    name: 'The Beginner\'s Journey',
    nameCn: '新手的旅程',
    type: 'main',
    level: 1,
    isTracked: true,
    active: true,
    completed: false,
    objectives: [
      { id: 'o1', description: '与长老奥尔德里克对话', current: 1, required: 1, completed: true },
      { id: 'o2', description: '消灭5只哥布林', current: 3, required: 5, completed: false },
      { id: 'o3', description: '向长老报告', current: 0, required: 1, completed: false },
    ],
    rewards: { exp: 500, gold: 100, items: ['新手之剑'] },
  },
  {
    id: 'q2',
    name: 'Herb Gathering',
    nameCn: '采集草药',
    type: 'side',
    level: 3,
    isTracked: true,
    active: true,
    completed: false,
    objectives: [
      { id: 'o4', description: '采集3株治疗草', current: 1, required: 3, completed: false },
    ],
    rewards: { exp: 200, gold: 50 },
  },
];

const samplePlayer = {
  level: 25,
  hp: 850,
  maxHp: 1200,
  mp: 420,
  maxMp: 600,
  exp: 4500,
  expToNext: 8000,
  attack: 156,
  defense: 89,
  speed: 42,
  critRate: 0.12,
  critDamage: 1.8,
};

const sampleParty: PartyMember[] = [
  { id: 'p1', name: '剑仙李白', level: 28, class: '战士', hp: 1500, maxHp: 1800, mp: 400, maxMp: 500, isLeader: true, isOnline: true },
  { id: 'p2', name: '医圣华佗', level: 26, class: '牧师', hp: 900, maxHp: 1100, mp: 700, maxMp: 800, isLeader: false, isOnline: true },
  { id: 'p3', name: '神射黄忠', level: 24, class: '游侠', hp: 800, maxHp: 1000, mp: 350, maxMp: 450, isLeader: false, isOnline: true },
];

const sampleBuffs: Buff[] = [
  { id: 'b1', name: 'Power Surge', nameCn: '力量涌动', icon: '⚡', type: 'buff', duration: 25, maxDuration: 30, stacks: 1 },
  { id: 'b2', name: 'Iron Skin', nameCn: '钢铁皮肤', icon: '🛡️', type: 'buff', duration: 15, maxDuration: 20, stacks: 2 },
  { id: 'b3', name: 'Poison', nameCn: '中毒', icon: '☠️', type: 'debuff', duration: 8, maxDuration: 15, stacks: 1 },
];

const sampleCombatLogs: CombatLog[] = [
  { id: 'l1', type: 'damage', text: '你对哥布林造成了 156 点伤害', timestamp: Date.now() - 5000 },
  { id: 'l2', type: 'crit', text: '暴击！你对哥布林造成了 320 点伤害', timestamp: Date.now() - 4000 },
  { id: 'l3', type: 'heal', text: '牧师恢复了 200 点生命值', timestamp: Date.now() - 3000 },
  { id: 'l4', type: 'damage', text: '哥布林对你造成了 45 点伤害', timestamp: Date.now() - 2000 },
  { id: 'l5', type: 'info', text: '哥布林已被击败！', timestamp: Date.now() - 1000 },
];

const sampleMount = {
  name: 'Swift Steed',
  nameCn: '疾风战马',
  speedBonus: 60,
  isActive: true,
};

export default function MMORPGGameHud() {
  const [showTutorial, setShowTutorial] = useState(true);
  const [tutorialStep, setTutorialStep] = useState(0);
  const [quests, setQuests] = useState<Quest[]>(sampleQuests);
  const [buffs, setBuffs] = useState<Buff[]>(sampleBuffs);
  const [combatLogs] = useState<CombatLog[]>(sampleCombatLogs);
  const [questCollapsed, setQuestCollapsed] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setBuffs(prev => prev.map(buff => ({
        ...buff,
        duration: Math.max(0, buff.duration - 1)
      })).filter(buff => buff.duration > 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleToggleTrack = (questId: string) => {
    setQuests(prev => prev.map(q => 
      q.id === questId ? { ...q, isTracked: !q.isTracked } : q
    ));
  };

  const handleQuestClick = (questId: string) => {
    console.log('Quest clicked:', questId);
  };

  return (
    <div className="relative w-full h-screen" style={{ background: '#0a0a1a' }}>
      <LoginBackground />
      
      <div className="absolute inset-0 pointer-events-none z-10" style={{ fontFamily: '"Microsoft YaHei", "SimHei", Arial, sans-serif' }}>
        <div className="absolute top-3 left-3">
          <PlayerStatsHUD player={samplePlayer} />
        </div>

        <div className="absolute top-3 right-3 space-y-3">
          <QuestTrackerHUD 
            quests={quests}
            onToggleTrack={handleToggleTrack}
            onQuestClick={handleQuestClick}
            collapsed={questCollapsed}
            onToggleCollapse={() => setQuestCollapsed(!questCollapsed)}
          />
        </div>

        <div className="absolute top-3 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <div className="text-center">
            <div className="text-white text-sm font-bold tracking-wider" style={{ textShadow: '0 0 10px rgba(68,136,255,0.5), 0 2px 4px rgba(0,0,0,0.8)' }}>
              青云山
            </div>
            <div className="text-blue-300 text-xs tracking-widest" style={{ textShadow: '0 0 8px rgba(68,136,255,0.3)' }}>
              Qingyun Mountain
            </div>
          </div>
          
          <BuffBar buffs={buffs} />
        </div>

        <div className="absolute top-24 left-3">
          <PartyHUD members={sampleParty} />
        </div>

        <div className="absolute top-24 right-3">
          <CombatLogHUD logs={combatLogs} />
        </div>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <MountHUD mount={sampleMount} />
          
          <div className="flex items-end gap-1.5 p-2 rounded-xl pointer-events-auto" style={{
            background: 'linear-gradient(180deg, rgba(10,10,30,0.85) 0%, rgba(15,15,40,0.9) 100%)',
            border: '1px solid rgba(68,136,255,0.2)',
            boxShadow: '0 -4px 20px rgba(0,0,0,0.5)',
          }}>
            {['1', '2', '3', '4', '5'].map((key, i) => (
              <button key={i} className="relative w-12 h-12 rounded-lg flex items-center justify-center text-xl transition-all hover:scale-110 hover:brightness-125 pointer-events-auto" style={{
                background: 'linear-gradient(135deg, rgba(30,30,60,0.8), rgba(40,40,80,0.8))',
                border: '1px solid rgba(68,136,255,0.3)',
              }}>
                {['⚔️', '🛡️', '✨', '🔥', '💨'][i]}
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded text-xs flex items-center justify-center bg-gray-800 text-gray-400 border border-gray-600" style={{ fontSize: 9 }}>
                  {key}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="absolute bottom-4 right-3 flex flex-col gap-1.5 pointer-events-auto">
          {[
            { label: '背包', key: 'I', icon: '🎒' },
            { label: '任务', key: 'L', icon: '📜' },
            { label: '地图', key: 'M', icon: '🗺️' },
            { label: '社交', key: 'O', icon: '👥' },
            { label: '设置', key: 'Esc', icon: '⚙️' },
          ].map(btn => (
            <button key={btn.label} className="w-12 h-12 rounded-lg flex flex-col items-center justify-center text-xs text-gray-300 hover:text-white transition-all hover:scale-110" style={{
              background: 'linear-gradient(135deg, rgba(10,10,30,0.85), rgba(20,20,50,0.85))',
              border: '1px solid rgba(68,136,255,0.2)',
            }}>
              <span className="text-lg">{btn.icon}</span>
              <span className="text-xs text-gray-500">{btn.key}</span>
            </button>
          ))}
        </div>

        <div className="absolute bottom-4 left-3 pointer-events-auto w-72">
          <div className="rounded-xl overflow-hidden" style={{
            background: 'rgba(5,5,20,0.85)',
            border: '1px solid rgba(68,136,255,0.15)',
          }}>
            <div className="flex items-center justify-between px-3 py-1.5" style={{
              background: 'rgba(20,20,50,0.9)',
              borderBottom: '1px solid rgba(68,136,255,0.1)',
            }}>
              <span className="text-blue-300 text-xs font-bold">聊天</span>
            </div>
            <div className="px-3 py-2 overflow-y-auto text-xs space-y-1" style={{ maxHeight: 100 }}>
              {[
                { channel: 'world', sender: '系统', content: '欢迎来到艾瑟兰世界！' },
                { channel: 'world', sender: '玩家1', content: '有人组队刷副本吗？' },
              ].map((msg, i) => (
                <div key={i}>
                  <span className={`font-bold ${
                    msg.channel === 'system' ? 'text-yellow-400' : 'text-green-400'
                  }`}>[{msg.sender}]</span>
                  <span className="text-gray-300 ml-1">{msg.content}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {showTutorial && (
        <TutorialGuide 
          step={tutorialStep}
          onNext={() => setTutorialStep(prev => prev + 1)}
          onPrev={() => setTutorialStep(prev => prev - 1)}
          onSkip={() => setShowTutorial(false)}
        />
      )}

      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 text-center pointer-events-auto">
        <p className="text-slate-400 text-xs">这是一个 MMORPG HUD 组件演示</p>
        {!showTutorial && (
          <button 
            onClick={() => { setShowTutorial(true); setTutorialStep(0); }}
            className="mt-2 px-4 py-1 rounded-lg text-xs text-blue-400 hover:text-blue-300 transition-all"
            style={{ background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.3)' }}
          >
            重新查看教程
          </button>
        )}
      </div>
    </div>
  );
}
