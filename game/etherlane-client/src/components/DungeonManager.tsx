import React, { useState, useEffect } from 'react';
import DungeonSelect from './DungeonSelect';
import BossBattle from './BossBattle';
import { api } from '../lib/api';

interface DungeonManagerProps {
  onBack: () => void;
}

type ViewState = 'select' | 'intro' | 'battle' | 'victory' | 'defeat';

const DungeonManager: React.FC<DungeonManagerProps> = ({ onBack }) => {
  const [viewState, setViewState] = useState<ViewState>('select');
  const [dungeons, setDungeons] = useState<any[]>([]);
  const [selectedDungeon, setSelectedDungeon] = useState<string | null>(null);
  const [sessionId, setSessionId] = useState<number | null>(null);
  const [bossData, setBossData] = useState<any>(null);
  const [playerData] = useState<any>({
    name: '玩家',
    hp: 100,
    maxHp: 100,
    level: 1
  });
  const [dialogue, setDialogue] = useState<any[]>([]);
  const [currentDialogueIndex, setCurrentDialogueIndex] = useState(0);
  const [rewards, setRewards] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadDungeons();
  }, []);

  const loadDungeons = async () => {
    try {
      setLoading(true);
      const data = await api.getDungeons();
      setDungeons(data);
    } catch (error) {
      console.error('Failed to load dungeons:', error);
      setDungeons([
        { id: 'wanfu_cave', name: '万蝠古窟', type: 'cave', theme: 'dark', description: '古老的蝙蝠巢穴，阴暗潮湿，蝙蝠成群' },
        { id: 'flaming_mountain', name: '火焰山', type: 'volcanic', theme: 'fire', description: '八百里火焰，岩浆流淌，酷热难耐' },
        { id: 'qingyun_temple', name: '青云大殿', type: 'temple', theme: 'holy', description: '青云门的核心殿堂，仙气缭绕，庄严神圣' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectDungeon = async (dungeonId: string) => {
    setSelectedDungeon(dungeonId);
    try {
      setLoading(true);
      const data = await api.startDungeon(dungeonId);
      setSessionId(data.session_id);
      setDialogue(data.dialogue || []);
      setCurrentDialogueIndex(0);
      setViewState('intro');
    } catch (error) {
      console.error('Failed to start dungeon:', error);
      mockStartDungeon(dungeonId);
    } finally {
      setLoading(false);
    }
  };

  const mockStartDungeon = (dungeonId: string) => {
    const bossMap: Record<string, any> = {
      'wanfu_cave': {
        model: { name: '黑水玄蛇', appearance: { features: ['venom_fangs'] } },
        mechanics: {}
      },
      'flaming_mountain': {
        model: { name: '牛魔王', appearance: { features: ['giant_horns'] } },
        mechanics: {}
      },
      'qingyun_temple': {
        model: { name: '道玄真人', appearance: { features: [] } },
        mechanics: {}
      }
    };

    setSessionId(1);
    setBossData(bossMap[dungeonId]);
    setDialogue([
      { speaker: '系统', text: '欢迎来到副本！准备好战斗了吗？' }
    ]);
    setCurrentDialogueIndex(0);
    setViewState('intro');
  };

  const handleNextDialogue = () => {
    if (currentDialogueIndex < dialogue.length - 1) {
      setCurrentDialogueIndex(currentDialogueIndex + 1);
    } else {
      setViewState('battle');
    }
  };

  const handleBattleAction = async (action: string, skillId?: string) => {
    try {
      if (sessionId) {
        const result = await api.bossBattleTurn(sessionId, action, skillId);
        
        if (result.result === 'victory') {
          setRewards(result.rewards);
          setViewState('victory');
        } else if (result.result === 'defeat') {
          setViewState('defeat');
        }
      }
    } catch (error) {
      console.error('Battle action failed:', error);
      mockBattleResult();
    }
  };

  const mockBattleResult = () => {
    if (Math.random() > 0.3) {
      setRewards({
        exp: 5000,
        gold: 2000,
        items: [
          { name: '玄蛇胆', type: 'material', quality: 'rare' },
          { name: '避毒珠', type: 'accessory', quality: 'epic' }
        ]
      });
      setViewState('victory');
    } else {
      setViewState('defeat');
    }
  };

  const handleExit = () => {
    setViewState('select');
    setSelectedDungeon(null);
    setSessionId(null);
    setRewards(null);
  };

  return (
    <div className="min-h-screen">
      {viewState === 'select' && (
        <DungeonSelect
          dungeons={dungeons}
          onSelect={handleSelectDungeon}
          onBack={onBack}
        />
      )}

      {viewState === 'intro' && (
        <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 p-4 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <button
              onClick={handleExit}
              className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg transition-all"
            >
              ← 退出
            </button>
            <h1 className="text-xl font-bold text-white">
              {dungeons.find(d => d.id === selectedDungeon)?.name}
            </h1>
            <div className="w-20"></div>
          </div>

          <div className="flex-1 flex items-center justify-center">
            <div className="bg-black/40 rounded-2xl p-8 max-w-lg w-full">
              {dialogue[currentDialogueIndex] && (
                <>
                  <div className="text-yellow-400 text-lg font-bold mb-4">
                    {dialogue[currentDialogueIndex].speaker}
                  </div>
                  <div className="text-white text-xl mb-8">
                    {dialogue[currentDialogueIndex].text}
                  </div>
                  <button
                    onClick={handleNextDialogue}
                    className="w-full bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 text-white py-4 rounded-xl font-bold text-lg transition-all"
                  >
                    {currentDialogueIndex < dialogue.length - 1 ? '继续 →' : '开始战斗！'}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {viewState === 'battle' && sessionId && (
        <BossBattle
          dungeonId={selectedDungeon || ''}
          sessionId={sessionId}
          bossData={bossData}
          playerData={playerData}
          onAction={handleBattleAction}
          onExit={handleExit}
        />
      )}

      {viewState === 'victory' && (
        <div className="min-h-screen bg-gradient-to-b from-yellow-900 to-orange-900 p-4 flex items-center justify-center">
          <div className="text-center">
            <div className="text-9xl mb-6">🏆</div>
            <h1 className="text-5xl font-bold text-white mb-4">胜利！</h1>
            <p className="text-yellow-200 text-xl mb-8">恭喜你成功击败Boss！</p>

            {rewards && (
              <div className="bg-black/30 rounded-xl p-6 mb-8">
                <h2 className="text-2xl font-bold text-white mb-4">奖励</h2>
                <div className="grid gap-3">
                  <div className="text-yellow-300 text-lg">✨ 经验: +{rewards.exp}</div>
                  <div className="text-yellow-300 text-lg">💰 金币: +{rewards.gold}</div>
                  {rewards.items?.map((item: any, idx: number) => (
                    <div key={idx} className="text-white">
                      📦 {item.name} ({item.quality})
                    </div>
                  ))}
                </div>
              </div>
            )}

            <button
              onClick={handleExit}
              className="bg-white text-orange-700 px-10 py-4 rounded-xl font-bold text-xl hover:bg-yellow-100 transition-all"
            >
              返回
            </button>
          </div>
        </div>
      )}

      {viewState === 'defeat' && (
        <div className="min-h-screen bg-gradient-to-b from-gray-900 to-slate-900 p-4 flex items-center justify-center">
          <div className="text-center">
            <div className="text-9xl mb-6">💀</div>
            <h1 className="text-5xl font-bold text-white mb-4">战败...</h1>
            <p className="text-gray-400 text-xl mb-8">不要气馁，再接再厉！</p>

            <div className="flex gap-4 justify-center">
              <button
                onClick={handleExit}
                className="bg-gray-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-500 transition-all"
              >
                返回
              </button>
              <button
                onClick={() => setViewState('battle')}
                className="bg-gradient-to-r from-red-500 to-red-700 text-white px-8 py-4 rounded-xl font-bold text-lg hover:from-red-600 hover:to-red-800 transition-all"
              >
                再战一次
              </button>
            </div>
          </div>
        </div>
      )}

      {loading && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="text-white text-xl">加载中...</div>
        </div>
      )}
    </div>
  );
};

export default DungeonManager;
