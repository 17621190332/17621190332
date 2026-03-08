import React, { useState, useEffect } from 'react';

export interface StoryDialogue {
  id: string;
  speaker: string;
  speakerTitle?: string;
  content: string;
  emotion?: 'normal' | 'happy' | 'sad' | 'angry' | 'surprised';
  choices?: StoryChoice[];
  portrait?: string;
}

export interface StoryChoice {
  id: string;
  text: string;
  nextDialogueId?: string;
  effect?: {
    karma?: number;
    relationship?: { [npcId: string]: number };
    items?: string[];
    exp?: number;
  };
}

export interface StoryChapter {
  id: string;
  name: string;
  nameCn: string;
  description: string;
  dialogues: StoryDialogue[];
  rewards: {
    exp: number;
    gold: number;
    items: string[];
  };
}

export interface AdventureEvent {
  id: string;
  name: string;
  nameCn: string;
  description: string;
  triggerCondition: {
    level?: number;
    zone?: string;
    time?: 'day' | 'night' | 'any';
    random?: number;
  };
  choices: AdventureChoice[];
  rewards?: {
    exp?: number;
    gold?: number;
    items?: string[];
    reputation?: { [faction: string]: number };
  };
}

export interface AdventureChoice {
  id: string;
  text: string;
  requirement?: {
    level?: number;
    items?: string[];
    stats?: { [stat: string]: number };
  };
  outcome: {
    success: boolean;
    message: string;
    rewards?: {
      exp?: number;
      gold?: number;
      items?: string[];
    };
  };
}

export interface NPCProfile {
  id: string;
  name: string;
  nameCn: string;
  title: string;
  faction?: string;
  portrait?: string;
  personality: string[];
  dialogues: { [dialogueId: string]: StoryDialogue };
  relationship: number;
  quests?: string[];
  shop?: string;
}

const DEFAULT_STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'chapter_1',
    name: 'Act 1: Mortal Immortal Fate',
    nameCn: '第一章：凡尘仙缘',
    description: '你本是凡间一名普通少年，却意外卷入修仙世界',
    dialogues: [
      {
        id: 'd1',
        speaker: '周半仙',
        speakerTitle: '青云门长老',
        content: '少年，我看你骨骼惊奇，灵根不凡，可愿拜入我青云门下？',
        emotion: 'normal',
        choices: [
          { id: 'c1', text: '弟子愿意！', nextDialogueId: 'd2', effect: { karma: 10, relationship: { 'zhou_banxian': 20 } } },
          { id: 'c2', text: '请前辈指点迷津', nextDialogueId: 'd3', effect: { karma: 5 } },
          { id: 'c3', text: '我还有家人...', nextDialogueId: 'd4', effect: { karma: -5 } }
        ]
      },
      {
        id: 'd2',
        speaker: '周半仙',
        speakerTitle: '青云门长老',
        content: '好！从今日起，你便是我青云门弟子。去吧，去大竹峰拜见田不易师伯。',
        emotion: 'happy'
      },
      {
        id: 'd3',
        speaker: '周半仙',
        speakerTitle: '青云门长老',
        content: '修仙之路，逆天而行。你需要斩断尘缘，方能得道。但若心有牵挂，亦可修情道...',
        emotion: 'normal'
      },
      {
        id: 'd4',
        speaker: '周半仙',
        speakerTitle: '青云门长老',
        content: '唉...凡尘牵挂，是修仙者最大的心魔。但若能守护所爱，未尝不是一种道。',
        emotion: 'sad'
      }
    ],
    rewards: { exp: 500, gold: 100, items: ['新手剑', '青云道袍'] }
  },
  {
    id: 'chapter_2',
    name: 'Act 2: Seven Peaks Tournament',
    nameCn: '第二章：七脉会武',
    description: '青云门七脉会武，你将代表大竹峰出战',
    dialogues: [
      {
        id: 'd1',
        speaker: '田不易',
        speakerTitle: '大竹峰首座',
        content: '徒儿，七脉会武在即，你准备得如何了？',
        emotion: 'normal',
        choices: [
          { id: 'c1', text: '弟子已准备就绪！', nextDialogueId: 'd2', effect: { relationship: { 'tian_buyi': 10 } } },
          { id: 'c2', text: '还请师伯指点', nextDialogueId: 'd3' }
        ]
      },
      {
        id: 'd2',
        speaker: '田不易',
        speakerTitle: '大竹峰首座',
        content: '好！有志气！记住，比武切磋，点到为止，切不可伤了同门情谊。',
        emotion: 'happy'
      },
      {
        id: 'd3',
        speaker: '田不易',
        speakerTitle: '大竹峰首座',
        content: '你的剑法还需精进。去吧，去后山修炼，我已让人准备了灵猴供你练手。',
        emotion: 'normal'
      }
    ],
    rewards: { exp: 1500, gold: 500, items: ['青云剑', '筑基丹'] }
  }
];

const DEFAULT_ADVENTURES: AdventureEvent[] = [
  {
    id: 'adventure_1',
    name: 'Mysterious Old Man',
    nameCn: '神秘老者',
    description: '你在山路上遇到一位神秘老者，他似乎在寻找什么...',
    triggerCondition: { level: 5, random: 0.1 },
    choices: [
      {
        id: 'a1',
        text: '上前询问',
        outcome: {
          success: true,
          message: '老者感激你的帮助，赠予你一颗珍贵的丹药',
          rewards: { exp: 200, items: ['筑基丹'] }
        }
      },
      {
        id: 'a2',
        text: '悄悄绕过',
        requirement: { level: 10 },
        outcome: {
          success: true,
          message: '你选择不惹麻烦，继续前行',
          rewards: { exp: 50 }
        }
      },
      {
        id: 'a3',
        text: '偷袭老者',
        outcome: {
          success: false,
          message: '老者实力深不可测，你被打得落花流水...',
          rewards: { exp: -100 }
        }
      }
    ]
  },
  {
    id: 'adventure_2',
    name: 'Spirit Beast Cub',
    nameCn: '灵兽幼崽',
    description: '你发现一只受伤的灵兽幼崽，它看起来很虚弱...',
    triggerCondition: { level: 10, random: 0.05 },
    choices: [
      {
        id: 'a1',
        text: '救治幼崽',
        requirement: { items: ['疗伤丹'] },
        outcome: {
          success: true,
          message: '幼崽康复后对你产生好感，愿意跟随你！',
          rewards: { exp: 500, items: ['灵兽蛋'] }
        }
      },
      {
        id: 'a2',
        text: '将其击杀',
        outcome: {
          success: true,
          message: '你获得了灵兽的内丹',
          rewards: { exp: 300, items: ['灵兽内丹'] }
        }
      },
      {
        id: 'a3',
        text: '默默离开',
        outcome: {
          success: true,
          message: '你选择不干涉，继续你的旅程'
        }
      }
    ]
  },
  {
    id: 'adventure_3',
    name: 'Hidden Cave',
    nameCn: '隐秘洞府',
    description: '你发现一个隐秘的洞府，里面似乎有宝物的气息...',
    triggerCondition: { level: 15, random: 0.03 },
    choices: [
      {
        id: 'a1',
        text: '探索洞府',
        outcome: {
          success: true,
          message: '你发现了一处上古修士的洞府，获得了珍贵的传承！',
          rewards: { exp: 1000, gold: 2000, items: ['上古剑谱', '灵石'] }
        }
      },
      {
        id: 'a2',
        text: '谨慎离开',
        outcome: {
          success: true,
          message: '你决定不冒险，记下位置后离开'
        }
      }
    ]
  },
  {
    id: 'adventure_4',
    name: 'Fairy Encounter',
    nameCn: '仙子奇遇',
    description: '月色朦胧，你偶遇一位正在沐浴的仙子...',
    triggerCondition: { level: 20, time: 'night', random: 0.01 },
    choices: [
      {
        id: 'a1',
        text: '立刻离开',
        outcome: {
          success: true,
          message: '你选择避嫌，仙子对你的品德表示赞赏',
          rewards: { exp: 500, items: ['仙子玉佩'] }
        }
      },
      {
        id: 'a2',
        text: '上前道歉',
        outcome: {
          success: true,
          message: '仙子接受了你的道歉，并与你结为道友',
          rewards: { exp: 800, items: ['道友信物'] }
        }
      },
      {
        id: 'a3',
        text: '偷看',
        outcome: {
          success: false,
          message: '仙子发现后大怒，将你打飞...',
          rewards: { exp: -200 }
        }
      }
    ]
  }
];

const DEFAULT_NPCS: NPCProfile[] = [
  {
    id: 'zhou_banxian',
    name: 'Zhou Banxian',
    nameCn: '周半仙',
    title: '青云门长老',
    personality: ['wisdom', 'kind', 'mysterious'],
    relationship: 50,
    dialogues: {
      'greeting': {
        id: 'greeting',
        speaker: '周半仙',
        speakerTitle: '青云门长老',
        content: '少年，你来了。今日可有什么收获？',
        emotion: 'normal'
      },
      'quest': {
        id: 'quest',
        speaker: '周半仙',
        speakerTitle: '青云门长老',
        content: '我有一事相托，你可愿帮我寻找失落的摄魂珠？',
        emotion: 'normal',
        choices: [
          { id: 'accept', text: '弟子愿意效劳', effect: { karma: 10 } },
          { id: 'decline', text: '弟子目前实力不足...', effect: { karma: -5 } }
        ]
      }
    },
    quests: ['xianxia_story_1_1']
  },
  {
    id: 'tian_buyi',
    name: 'Tian Buyi',
    nameCn: '田不易',
    title: '大竹峰首座',
    personality: ['strict', 'protective', 'proud'],
    relationship: 30,
    dialogues: {
      'greeting': {
        id: 'greeting',
        speaker: '田不易',
        speakerTitle: '大竹峰首座',
        content: '哼，你来了。今日修炼如何？',
        emotion: 'normal'
      },
      'training': {
        id: 'training',
        speaker: '田不易',
        speakerTitle: '大竹峰首座',
        content: '修炼之道，贵在坚持。去吧，去后山修炼！',
        emotion: 'normal'
      }
    },
    quests: ['xianxia_story_2_1']
  },
  {
    id: 'lu_xueqi',
    name: 'Lu Xueqi',
    nameCn: '陆雪琪',
    title: '小竹峰天才',
    personality: ['cold', 'talented', 'secretly_kind'],
    relationship: 20,
    dialogues: {
      'greeting': {
        id: 'greeting',
        speaker: '陆雪琪',
        speakerTitle: '小竹峰天才',
        content: '...有什么事吗？',
        emotion: 'normal'
      },
      'friend': {
        id: 'friend',
        speaker: '陆雪琪',
        speakerTitle: '小竹峰天才',
        content: '你...最近还好吗？',
        emotion: 'normal'
      }
    }
  },
  {
    id: 'zhang_xiaofan',
    name: 'Zhang Xiaofan',
    nameCn: '张小凡',
    title: '大竹峰弟子',
    personality: ['kind', 'loyal', 'troubled'],
    relationship: 60,
    dialogues: {
      'greeting': {
        id: 'greeting',
        speaker: '张小凡',
        speakerTitle: '大竹峰弟子',
        content: '师弟！你来了！要不要一起去后山修炼？',
        emotion: 'happy'
      }
    }
  }
];

export const StoryDialoguePanel: React.FC<{
  dialogue: StoryDialogue;
  onChoice: (choice: StoryChoice) => void;
  onContinue: () => void;
}> = ({ dialogue, onChoice, onContinue }) => {
  const emotionColors: Record<string, string> = {
    normal: '#fff',
    happy: '#4ade80',
    sad: '#60a5fa',
    angry: '#f87171',
    surprised: '#fbbf24'
  };

  return (
    <div className="fixed inset-0 flex items-end justify-center bg-black/70 z-50 p-4">
      <div className="w-full max-w-4xl bg-gray-900/95 rounded-t-lg border border-gray-700 p-6">
        <div className="flex items-start gap-4 mb-4">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-3xl">
            {dialogue.speaker[0]}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-bold text-lg" style={{ color: emotionColors[dialogue.emotion || 'normal'] }}>
                {dialogue.speaker}
              </span>
              {dialogue.speakerTitle && (
                <span className="text-xs text-gray-400 bg-gray-800 px-2 py-0.5 rounded">
                  {dialogue.speakerTitle}
                </span>
              )}
            </div>
            <p className="text-gray-200 text-lg leading-relaxed">{dialogue.content}</p>
          </div>
        </div>

        {dialogue.choices && dialogue.choices.length > 0 ? (
          <div className="space-y-2 mt-4">
            {dialogue.choices.map((choice, index) => (
              <button
                key={choice.id}
                className="w-full text-left p-3 rounded bg-gray-800/50 hover:bg-gray-700/50 border border-gray-600 hover:border-purple-500 transition-all"
                onClick={() => onChoice(choice)}
              >
                <span className="text-gray-400 mr-2">[{index + 1}]</span>
                <span className="text-gray-200">{choice.text}</span>
                {choice.effect?.karma && (
                  <span className={`ml-2 text-xs ${choice.effect.karma > 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {choice.effect.karma > 0 ? '+' : ''}{choice.effect.karma} 善恶值
                  </span>
                )}
              </button>
            ))}
          </div>
        ) : (
          <button
            className="w-full mt-4 p-3 rounded bg-purple-600/50 hover:bg-purple-600/70 text-white transition-all"
            onClick={onContinue}
          >
            继续
          </button>
        )}
      </div>
    </div>
  );
};

export const AdventureEventPanel: React.FC<{
  event: AdventureEvent;
  onChoice: (choice: AdventureChoice) => void;
  onDismiss: () => void;
}> = ({ event, onChoice, onDismiss }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-50 p-4">
      <div className="w-full max-w-lg bg-gradient-to-b from-gray-900 to-gray-800 rounded-lg border border-yellow-600/50 p-6">
        <div className="text-center mb-4">
          <span className="text-4xl">✨</span>
          <h3 className="text-xl font-bold text-yellow-400 mt-2">奇遇事件</h3>
        </div>
        
        <h4 className="text-lg font-bold text-white text-center mb-2">{event.nameCn}</h4>
        <p className="text-gray-300 text-center mb-6">{event.description}</p>
        
        <div className="space-y-2">
          {event.choices.map((choice, index) => {
            const canChoose = !choice.requirement || 
              (!choice.requirement.level || true) &&
              (!choice.requirement.items || true);
            
            return (
              <button
                key={choice.id}
                className={`w-full text-left p-3 rounded border transition-all ${
                  canChoose 
                    ? 'bg-gray-800/50 hover:bg-gray-700/50 border-gray-600 hover:border-yellow-500' 
                    : 'bg-gray-900/50 border-gray-800 opacity-50 cursor-not-allowed'
                }`}
                onClick={() => canChoose && onChoice(choice)}
                disabled={!canChoose}
              >
                <span className="text-gray-400 mr-2">[{index + 1}]</span>
                <span className="text-gray-200">{choice.text}</span>
                {choice.requirement?.level && (
                  <span className="ml-2 text-xs text-blue-400">需要Lv.{choice.requirement.level}</span>
                )}
              </button>
            );
          })}
        </div>
        
        <button
          className="w-full mt-4 p-2 rounded bg-gray-700/50 hover:bg-gray-600/50 text-gray-400 text-sm"
          onClick={onDismiss}
        >
          离开
        </button>
      </div>
    </div>
  );
};

export const NPCInteractionPanel: React.FC<{
  npc: NPCProfile;
  onDialogue: (dialogueId: string) => void;
  onQuest: (questId: string) => void;
  onShop: () => void;
  onClose: () => void;
}> = ({ npc, onDialogue, onQuest, onShop, onClose }) => {
  const relationshipLevel = Math.floor(npc.relationship / 20);
  const relationshipLabel = ['陌生', '认识', '熟悉', '友好', '亲密', '挚友'][relationshipLevel] || '挚友';
  const relationshipColor = ['#9ca3af', '#60a5fa', '#4ade80', '#fbbf24', '#f87171', '#a855f7'][relationshipLevel] || '#a855f7';

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-50 p-4">
      <div className="w-full max-w-md bg-gray-900/95 rounded-lg border border-gray-700 p-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-2xl font-bold">
            {npc.nameCn[0]}
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-lg text-white">{npc.nameCn}</h3>
            <p className="text-sm text-gray-400">{npc.title}</p>
            <div className="flex items-center gap-2 mt-1">
              <div className="flex-1 h-2 bg-gray-800 rounded overflow-hidden">
                <div 
                  className="h-full transition-all" 
                  style={{ width: `${(npc.relationship % 100)}%`, backgroundColor: relationshipColor }}
                />
              </div>
              <span className="text-xs" style={{ color: relationshipColor }}>{relationshipLabel}</span>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <button
            className="w-full p-3 rounded bg-gray-800/50 hover:bg-gray-700/50 border border-gray-600 text-left"
            onClick={() => onDialogue('greeting')}
          >
            <span className="text-gray-400 mr-2">💬</span>
            <span className="text-gray-200">交谈</span>
          </button>
          
          {npc.quests && npc.quests.length > 0 && (
            <button
              className="w-full p-3 rounded bg-gray-800/50 hover:bg-gray-700/50 border border-yellow-600/30 text-left"
              onClick={() => { if (npc.quests && npc.quests.length > 0) onQuest(npc.quests[0]); }}
            >
              <span className="text-yellow-400 mr-2">📜</span>
              <span className="text-gray-200">接受任务</span>
            </button>
          )}
          
          {npc.shop && (
            <button
              className="w-full p-3 rounded bg-gray-800/50 hover:bg-gray-700/50 border border-blue-600/30 text-left"
              onClick={onShop}
            >
              <span className="text-blue-400 mr-2">🛒</span>
              <span className="text-gray-200">商店</span>
            </button>
          )}
        </div>

        <button
          className="w-full mt-4 p-2 rounded bg-gray-700/50 hover:bg-gray-600/50 text-gray-400 text-sm"
          onClick={onClose}
        >
          离开
        </button>
      </div>
    </div>
  );
};

export const StoryChapterList: React.FC<{
  chapters: StoryChapter[];
  currentChapter: string | null;
  onSelect: (chapterId: string) => void;
}> = ({ chapters, currentChapter, onSelect }) => {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-bold text-gray-300 mb-2">剧情章节</h3>
      {chapters.map((chapter, index) => {
        const isCompleted = false;
        const isCurrent = currentChapter === chapter.id;
        const isLocked = index > 0 && !isCompleted && !isCurrent;
        
        return (
          <div
            key={chapter.id}
            className={`p-3 rounded border transition-all cursor-pointer ${
              isLocked 
                ? 'bg-gray-900/50 border-gray-800 opacity-50' 
                : isCurrent
                  ? 'bg-purple-900/30 border-purple-500'
                  : 'bg-gray-800/50 border-gray-700 hover:border-purple-500/50'
            }`}
            onClick={() => !isLocked && onSelect(chapter.id)}
          >
            <div className="flex items-center justify-between">
              <span className="font-bold text-white">{chapter.nameCn}</span>
              {isCompleted && <span className="text-green-400 text-xs">✓ 已完成</span>}
              {isCurrent && <span className="text-purple-400 text-xs">进行中</span>}
              {isLocked && <span className="text-gray-500 text-xs">🔒 未解锁</span>}
            </div>
            <p className="text-xs text-gray-400 mt-1">{chapter.description}</p>
          </div>
        );
      })}
    </div>
  );
};

export const XianxiaStoryManager: React.FC<{
  onCompleteChapter?: (chapterId: string) => void;
}> = ({ onCompleteChapter }) => {
  const [chapters] = useState<StoryChapter[]>(DEFAULT_STORY_CHAPTERS);
  const [currentChapter, setCurrentChapter] = useState<StoryChapter | null>(null);
  const [currentDialogueIndex, setCurrentDialogueIndex] = useState(0);
  const [showDialogue, setShowDialogue] = useState(false);

  const handleSelectChapter = (chapterId: string) => {
    const chapter = chapters.find(c => c.id === chapterId);
    if (chapter) {
      setCurrentChapter(chapter);
      setCurrentDialogueIndex(0);
      setShowDialogue(true);
    }
  };

  const handleChoice = (choice: StoryChoice) => {
    if (choice.nextDialogueId) {
      const index = currentChapter?.dialogues.findIndex(d => d.id === choice.nextDialogueId) ?? -1;
      if (index >= 0) {
        setCurrentDialogueIndex(index);
      }
    } else {
      handleContinue();
    }
  };

  const handleContinue = () => {
    if (currentChapter && currentDialogueIndex < currentChapter.dialogues.length - 1) {
      setCurrentDialogueIndex(prev => prev + 1);
    } else {
      setShowDialogue(false);
      if (currentChapter) {
        onCompleteChapter?.(currentChapter.id);
      }
      setCurrentChapter(null);
    }
  };

  return (
    <div>
      <StoryChapterList
        chapters={chapters}
        currentChapter={currentChapter?.id || null}
        onSelect={handleSelectChapter}
      />
      
      {showDialogue && currentChapter && currentChapter.dialogues[currentDialogueIndex] && (
        <StoryDialoguePanel
          dialogue={currentChapter.dialogues[currentDialogueIndex]}
          onChoice={handleChoice}
          onContinue={handleContinue}
        />
      )}
    </div>
  );
};

export const AdventureEventManager: React.FC<{
  playerLevel: number;
  currentZone: string;
  onTriggerAdventure?: (event: AdventureEvent) => void;
}> = ({ playerLevel, currentZone, onTriggerAdventure }) => {
  const [currentEvent, setCurrentEvent] = useState<AdventureEvent | null>(null);
  const [outcomeMessage, setOutcomeMessage] = useState<string | null>(null);

  useEffect(() => {
    const checkRandomEvent = () => {
      if (currentEvent) return;
      
      const eligibleEvents = DEFAULT_ADVENTURES.filter(event => {
        if (event.triggerCondition.level && playerLevel < event.triggerCondition.level) return false;
        if (event.triggerCondition.random && Math.random() > event.triggerCondition.random) return false;
        return true;
      });

      if (eligibleEvents.length > 0 && Math.random() < 0.01) {
        const randomEvent = eligibleEvents[Math.floor(Math.random() * eligibleEvents.length)];
        setCurrentEvent(randomEvent);
        onTriggerAdventure?.(randomEvent);
      }
    };

    const interval = setInterval(checkRandomEvent, 30000);
    return () => clearInterval(interval);
  }, [playerLevel, currentZone, currentEvent, onTriggerAdventure]);

  const handleChoice = (choice: AdventureChoice) => {
    setOutcomeMessage(choice.outcome.message);
    setTimeout(() => {
      setCurrentEvent(null);
      setOutcomeMessage(null);
    }, 3000);
  };

  if (outcomeMessage) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-50 p-4">
        <div className="bg-gray-900/95 rounded-lg border border-gray-700 p-6 max-w-md text-center">
          <p className="text-lg text-white">{outcomeMessage}</p>
        </div>
      </div>
    );
  }

  if (currentEvent) {
    return (
      <AdventureEventPanel
        event={currentEvent}
        onChoice={handleChoice}
        onDismiss={() => setCurrentEvent(null)}
      />
    );
  }

  return null;
};

export const NPCManager: React.FC<{
  npcs?: NPCProfile[];
  onInteract?: (npcId: string, action: string) => void;
}> = ({ npcs = DEFAULT_NPCS, onInteract }) => {
  const [selectedNPC, setSelectedNPC] = useState<NPCProfile | null>(null);

  const handleDialogue = (dialogueId: string) => {
    if (selectedNPC) {
      onInteract?.(selectedNPC.id, `dialogue:${dialogueId}`);
    }
    setSelectedNPC(null);
  };

  const handleQuest = (questId: string) => {
    if (selectedNPC) {
      onInteract?.(selectedNPC.id, `quest:${questId}`);
    }
    setSelectedNPC(null);
  };

  const handleShop = () => {
    if (selectedNPC) {
      onInteract?.(selectedNPC.id, 'shop');
    }
    setSelectedNPC(null);
  };

  return (
    <div>
      <h3 className="text-sm font-bold text-gray-300 mb-2">NPC列表</h3>
      <div className="grid grid-cols-2 gap-2">
        {npcs.map(npc => (
          <div
            key={npc.id}
            className="p-2 rounded bg-gray-800/50 border border-gray-700 cursor-pointer hover:border-purple-500/50"
            onClick={() => setSelectedNPC(npc)}
          >
            <div className="font-bold text-sm text-white">{npc.nameCn}</div>
            <div className="text-xs text-gray-400">{npc.title}</div>
          </div>
        ))}
      </div>

      {selectedNPC && (
        <NPCInteractionPanel
          npc={selectedNPC}
          onDialogue={handleDialogue}
          onQuest={handleQuest}
          onShop={handleShop}
          onClose={() => setSelectedNPC(null)}
        />
      )}
    </div>
  );
};

export default {
  StoryDialoguePanel,
  AdventureEventPanel,
  NPCInteractionPanel,
  StoryChapterList,
  XianxiaStoryManager,
  AdventureEventManager,
  NPCManager,
  DEFAULT_STORY_CHAPTERS,
  DEFAULT_ADVENTURES,
  DEFAULT_NPCS
};
