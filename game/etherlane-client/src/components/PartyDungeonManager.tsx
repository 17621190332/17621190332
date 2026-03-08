import React, { useState } from 'react';
import { Party, PartyMember } from '../gameStore';

interface PartyDungeonManagerProps {
  party?: Party | null;
  onJoinParty?: (partyId: string) => void;
  onCreateParty?: () => void;
  onLeaveParty?: () => void;
  onInviteMember?: (playerName: string) => void;
  onKickMember?: (memberId: string) => void;
  onStartDungeon?: (dungeonId: string) => void;
  availableDungeons?: any[];
  onlinePlayers?: string[];
}

const DEFAULT_PARTY_MEMBERS: PartyMember[] = [
  { id: 'p1', name: 'Hero', level: 50, class: '战士', hp: 9000, maxHp: 10000, isOnline: true, isLeader: true },
  { id: 'p2', name: 'MageKing', level: 48, class: '法师', hp: 7500, maxHp: 8000, isOnline: true, isLeader: false }
];

const DEFAULT_PARTY: Party = {
  id: 'party_1',
  members: DEFAULT_PARTY_MEMBERS,
  leaderId: 'p1',
  isInDungeon: false
};

const DEFAULT_DUNGEONS = [
  { id: 'dungeon_1', name: '暗影深渊', level_req: 40, players: 3, difficulty: '普通', rewards: ['史诗装备', '大量金币'] },
  { id: 'dungeon_2', name: '星穹神殿', level_req: 50, players: 5, difficulty: '困难', rewards: ['传说装备', '稀有材料'] },
  { id: 'dungeon_3', name: '龙巢', level_req: 60, players: 5, difficulty: '史诗', rewards: ['神器碎片', '龙鳞'] }
];

const DEFAULT_ONLINE_PLAYERS = ['Player1', 'Player2', 'Player3', 'Player4', 'Player5'];

export const PartyDungeonManager: React.FC<PartyDungeonManagerProps> = (props) => {
  const {
    party = DEFAULT_PARTY,
    onJoinParty: _onJoinParty,
    onCreateParty,
    onLeaveParty,
    onInviteMember,
    onKickMember,
    onStartDungeon,
    availableDungeons = DEFAULT_DUNGEONS,
    onlinePlayers: _onlinePlayers = DEFAULT_ONLINE_PLAYERS
  } = props;

  const handleCreateParty = () => {
    if (onCreateParty) onCreateParty();
    else console.log('Create party');
  };

  const handleLeaveParty = () => {
    if (onLeaveParty) onLeaveParty();
    else console.log('Leave party');
  };

  const handleInviteMember = (playerName: string) => {
    if (onInviteMember) onInviteMember(playerName);
    else console.log('Invite:', playerName);
  };

  const handleKickMember = (memberId: string) => {
    if (onKickMember) onKickMember(memberId);
    else console.log('Kick:', memberId);
  };

  const handleStartDungeon = (dungeonId: string) => {
    if (onStartDungeon) onStartDungeon(dungeonId);
    else console.log('Start dungeon:', dungeonId);
  };

  const [invitePlayerName, setInvitePlayerName] = useState('');
  const [selectedDungeon, setSelectedDungeon] = useState<string | null>(null);
  const [matching, setMatching] = useState(false);

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white">组队副本</h2>
        {!party && (
          <div className="flex gap-2">
            <button
              className="px-4 py-2 bg-green-600 hover:bg-green-500 rounded-lg font-medium text-white"
              onClick={handleCreateParty}
            >
              创建队伍
            </button>
          </div>
        )}
      </div>

      {!party ? (
        <div className="flex-1 flex flex-col items-center justify-center">
          <div className="text-6xl mb-4">👥</div>
          <p className="text-gray-400 mb-4">你当前没有队伍</p>
          <div className="flex gap-3">
            <button
              className="px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-lg font-medium text-white"
              onClick={handleCreateParty}
            >
              创建队伍
            </button>
            <button
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                matching
                  ? 'bg-yellow-600 text-white animate-pulse'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
              onClick={() => setMatching(!matching)}
            >
              {matching ? '匹配中...' : '快速匹配'}
            </button>
          </div>
        </div>
      ) : (
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white">队伍成员 ({party.members.length}/5)</h3>
              {party.leaderId && (
                <button
                  className="px-3 py-1 bg-red-600 hover:bg-red-500 rounded text-sm text-white"
                  onClick={handleLeaveParty}
                >
                  离开队伍
                </button>
              )}
            </div>

            <div className="space-y-2">
              {party.members.map((member: PartyMember) => (
                <div
                  key={member.id}
                  className={`flex items-center justify-between p-3 rounded-lg ${
                    member.isLeader ? 'bg-yellow-900/30 border border-yellow-600/30' : 'bg-gray-700/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-lg">
                      {member.name.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-white">{member.name}</span>
                        {member.isLeader && <span className="text-xs text-yellow-400">👑 队长</span>}
                      </div>
                      <div className="text-xs text-gray-400">
                        Lv.{member.level} {member.class}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-20">
                      <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
                        <span>HP</span>
                        <span>{member.hp}/{member.maxHp}</span>
                      </div>
                      <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-green-500"
                          style={{ width: `${(member.hp / member.maxHp) * 100}%` }}
                        />
                      </div>
                    </div>
                    <div
                      className={`w-3 h-3 rounded-full ${member.isOnline ? 'bg-green-500' : 'bg-gray-500'}`}
                    />
                    {member.isLeader && party.leaderId && (
                      <button
                        className="px-2 py-1 bg-red-800 hover:bg-red-700 rounded text-xs text-white"
                        onClick={() => handleKickMember(member.id)}
                      >
                        踢出
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {party.leaderId && (
              <div className="mt-4 flex gap-2">
                <input
                  type="text"
                  className="flex-1 px-3 py-2 bg-gray-700 rounded border border-gray-600 text-white text-sm"
                  placeholder="输入玩家名称邀请..."
                  value={invitePlayerName}
                  onChange={(e) => setInvitePlayerName(e.target.value)}
                />
                <button
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded text-white text-sm"
                  onClick={() => {
                    if (invitePlayerName) {
                      handleInviteMember(invitePlayerName);
                      setInvitePlayerName('');
                    }
                  }}
                >
                  邀请
                </button>
              </div>
            )}
          </div>

          <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
            <h3 className="text-lg font-bold text-white mb-4">选择副本</h3>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {availableDungeons.map((dungeon) => {
                const canEnter = party.members.every((m: PartyMember) => m.level >= dungeon.level_req);
                return (
                  <div
                    key={dungeon.id}
                    className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                      selectedDungeon === dungeon.id
                        ? 'bg-purple-900/30 border-purple-500'
                        : canEnter
                        ? 'bg-gray-700/50 border-gray-600 hover:border-gray-500'
                        : 'bg-gray-800/50 border-gray-700 opacity-50 cursor-not-allowed'
                    }`}
                    onClick={() => canEnter && setSelectedDungeon(dungeon.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-white">{dungeon.name}</h4>
                        <div className="text-xs text-gray-400 mt-1">
                          等级要求: Lv.{dungeon.level_req} | 人数: {dungeon.players}人 | 难度: {dungeon.difficulty}
                        </div>
                        <div className="text-xs text-yellow-400 mt-1">
                          掉落: {dungeon.rewards?.join(', ') || '无'}
                        </div>
                      </div>
                      <div className="text-2xl">🏰</div>
                    </div>
                    {!canEnter && (
                      <div className="text-xs text-red-400 mt-2">
                        队伍中有成员等级不足
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {selectedDungeon && (
              <button
                className="w-full mt-4 py-3 bg-red-600 hover:bg-red-500 rounded-lg font-bold text-white"
                onClick={() => handleStartDungeon(selectedDungeon)}
              >
                开始挑战
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
