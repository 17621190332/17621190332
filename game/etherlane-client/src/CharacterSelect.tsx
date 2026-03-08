// Character creation screen
import { useState } from 'react';

interface Props {
  onCreate: (name: string, race: string, charClass: string, faction: string) => void;
}

const races = [
  { id: 'human', name: '人类', desc: '适应力强，全属性均衡', icon: '🧑' },
  { id: 'elf', name: '精灵', desc: '魔法天赋，高速度', icon: '🧝' },
  { id: 'dwarf', name: '矮人', desc: '坚韧不拔，高防御', icon: '⛏️' },
  { id: 'orc', name: '兽人', desc: '力量强大，高攻击', icon: '👹' },
];

const classes = [
  { id: 'warrior', name: '战士', desc: '近战坦克，高生命高防御', icon: '⚔️', role: '坦克/近战' },
  { id: 'mage', name: '法师', desc: '远程魔法输出，高伤害', icon: '🔮', role: '远程输出' },
  { id: 'ranger', name: '游侠', desc: '远程物理输出，高速度', icon: '🏹', role: '远程输出' },
  { id: 'priest', name: '牧师', desc: '治愈支援，团队核心', icon: '✨', role: '治疗/支援' },
  { id: 'assassin', name: '刺客', desc: '近战爆发，高暴击', icon: '🗡️', role: '近战输出' },
  { id: 'warlock', name: '术士', desc: '暗影魔法，持续伤害', icon: '🌑', role: '远程输出' },
];

const factions = [
  { id: 'holy_alliance', name: '圣光联盟', desc: '守护星穹核心，维护大陆和平', color: '#4488ff', icon: '⚜️' },
  { id: 'shadow_cult', name: '暗影教派', desc: '追求力量，掌控艾瑟兰大陆', color: '#8844cc', icon: '🌙' },
  { id: 'iron_forge', name: '铁炉同盟', desc: '研究星核碎片，打造强大装备', color: '#cc8844', icon: '🔨' },
  { id: 'star_tribe', name: '星陨部落', desc: '重建星灵帝国，收集星核碎片', color: '#44ccaa', icon: '🌟' },
];

export default function CharacterSelect({ onCreate }: Props) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [race, setRace] = useState('human');
  const [charClass, setCharClass] = useState('warrior');
  const [faction, setFaction] = useState('holy_alliance');

  const handleCreate = () => {
    if (!name.trim()) return;
    onCreate(name.trim(), race, charClass, faction);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" style={{
      background: 'radial-gradient(ellipse at center, #0a0a2e 0%, #000010 100%)',
    }}>
      {/* Animated stars background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 3 + 1,
              height: Math.random() * 3 + 1,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.8 + 0.2,
              animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>
      <div className="relative w-full max-w-4xl mx-4 p-1 rounded-2xl" style={{
        background: 'linear-gradient(135deg, #4488ff33, #8844cc33, #ffaa4433)',
      }}>
        <div className="rounded-2xl p-8" style={{
          background: 'linear-gradient(180deg, #0d0d2b 0%, #1a1a3e 100%)',
          boxShadow: '0 0 60px rgba(68, 136, 255, 0.15), inset 0 0 60px rgba(0,0,0,0.5)',
        }}>
          {/* Title */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-2" style={{
              background: 'linear-gradient(90deg, #4488ff, #cc88ff, #ffaa44)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textShadow: '0 0 30px rgba(68, 136, 255, 0.3)',
            }}>
              艾瑟兰：星穹纪元
            </h1>
            <p className="text-blue-300 text-sm tracking-widest">AETHERAN: ERA OF THE STAR DOME</p>
          </div>
          {/* Step indicator */}
          <div className="flex justify-center gap-2 mb-6">
            {['命名', '种族', '职业', '势力'].map((s, i) => (
              <div key={i} className="flex items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                    i === step ? 'bg-blue-500 text-white scale-110' : i < step ? 'bg-blue-700 text-blue-200' : 'bg-gray-700 text-gray-400'
                  }`}
                >
                  {i + 1}
                </div>
                <span className={`ml-1 text-xs ${i === step ? 'text-blue-300' : 'text-gray-500'}`}>{s}</span>
                {i < 3 && <div className={`w-8 h-0.5 mx-1 ${i < step ? 'bg-blue-600' : 'bg-gray-700'}`} />}
              </div>
            ))}
          </div>
          {/* Step content */}
          <div className="min-h-64">
            {step === 0 && (
              <div className="text-center">
                <h2 className="text-xl text-blue-200 mb-6">为你的角色命名</h2>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="输入角色名称..."
                  maxLength={12}
                  className="w-72 px-6 py-3 bg-gray-800 border border-blue-500/30 rounded-lg text-white text-center text-lg focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 placeholder-gray-500"
                  autoFocus
                  onKeyDown={(e) => { if (e.key === 'Enter' && name.trim()) setStep(1); }}
                />
                <p className="text-gray-400 text-sm mt-3">这个名字将在艾瑟兰大陆上传颂</p>
              </div>
            )}
            {step === 1 && (
              <div>
                <h2 className="text-xl text-blue-200 mb-4 text-center">选择种族</h2>
                <div className="grid grid-cols-3 gap-3">
                  {races.map(r => (
                    <button
                      key={r.id}
                      onClick={() => setRace(r.id)}
                      className={`p-4 rounded-lg border transition-all duration-200 text-left hover:scale-105 ${
                        race === r.id
                          ? 'border-blue-400 bg-blue-900/40 shadow-lg shadow-blue-500/20'
                          : 'border-gray-600/30 bg-gray-800/30 hover:border-gray-500'
                      }`}
                    >
                      <div className="text-2xl mb-1">{r.icon}</div>
                      <div className="text-white font-bold">{r.name}</div>
                      <div className="text-gray-400 text-xs mt-1">{r.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}
            {step === 2 && (
              <div>
                <h2 className="text-xl text-blue-200 mb-4 text-center">选择职业</h2>
                <div className="grid grid-cols-3 gap-3">
                  {classes.map(c => (
                    <button
                      key={c.id}
                      onClick={() => setCharClass(c.id)}
                      className={`p-4 rounded-lg border transition-all duration-200 text-left hover:scale-105 ${
                        charClass === c.id
                          ? 'border-blue-400 bg-blue-900/40 shadow-lg shadow-blue-500/20'
                          : 'border-gray-600/30 bg-gray-800/30 hover:border-gray-500'
                      }`}
                    >
                      <div className="text-2xl mb-1">{c.icon}</div>
                      <div className="text-white font-bold">{c.name}</div>
                      <div className="text-blue-300 text-xs">{c.role}</div>
                      <div className="text-gray-400 text-xs mt-1">{c.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}
            {step === 3 && (
              <div>
                <h2 className="text-xl text-blue-200 mb-4 text-center">选择势力</h2>
                <div className="grid grid-cols-2 gap-3">
                  {factions.map(f => (
                    <button
                      key={f.id}
                      onClick={() => setFaction(f.id)}
                      className={`p-5 rounded-lg border transition-all duration-200 text-left hover:scale-105 ${
                        faction === f.id
                          ? 'border-blue-400 bg-blue-900/40 shadow-lg'
                          : 'border-gray-600/30 bg-gray-800/30 hover:border-gray-500'
                      }`}
                      style={faction === f.id ? { boxShadow: `0 0 20px ${f.color}33` } : {}}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-2xl">{f.icon}</span>
                        <span className="text-white font-bold text-lg" style={{ color: f.color }}>{f.name}</span>
                      </div>
                      <div className="text-gray-300 text-sm">{f.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          {/* Navigation */}
          <div className="flex justify-between mt-6">
            <button
              onClick={() => setStep(Math.max(0, step - 1))}
              className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${
                step === 0 ? 'invisible' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              上一步
            </button>
            {step < 3 ? (
              <button
                onClick={() => { if (step === 0 && !name.trim()) return; setStep(step + 1); }}
                className={`px-8 py-2 rounded-lg text-sm font-bold transition-all ${
                  step === 0 && !name.trim()
                    ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                    : 'bg-blue-600 text-white hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/30'
                }`}
              >
                下一步
              </button>
            ) : (
              <button
                onClick={handleCreate}
                className="px-10 py-3 rounded-lg text-lg font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-amber-500 text-white hover:scale-105 transition-all hover:shadow-xl hover:shadow-purple-500/30"
              >
                踏入艾瑟兰
              </button>
            )}
          </div>
        </div>
      </div>
      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  );
}