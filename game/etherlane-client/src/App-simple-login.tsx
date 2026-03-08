import { useState, useEffect } from 'react';
import { api } from './lib/api';
import { audioManager } from './AudioManager';

function App() {
  const [view, setView] = useState<'login' | 'create_character' | 'game'>('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    audioManager.init();
  }, []);

  if (view === 'login') {
    return (
      <div 
        className="min-h-screen flex items-center justify-center" 
        style={{ background: 'radial-gradient(ellipse at center, #1a1a3e 0%, #0a0a1a 70%)' }}
      >
        <div className="game-panel p-8 w-96">
          <h1 className="text-2xl font-bold text-center mb-2" style={{ color: '#8ac4ff', textShadow: '0 0 20px rgba(100,150,255,0.5)' }}>
            艾瑟兰：星穹纪元
          </h1>
          <p className="text-center text-sm mb-6 opacity-60">Etherlane: Starry Era</p>
          <input 
            className="w-full mb-3 p-2 rounded bg-gray-800 border border-gray-600 text-white" 
            placeholder="用户名" 
            value={username} 
            onChange={e => setUsername(e.target.value)} 
          />
          <input 
            className="w-full mb-4 p-2 rounded bg-gray-800 border border-gray-600 text-white" 
            type="password" 
            placeholder="密码" 
            value={password} 
            onChange={e => setPassword(e.target.value)} 
          />
          <div className="flex gap-3">
            <button 
              className="game-btn game-btn-primary flex-1" 
              onClick={() => setView('game')}
            >
              测试登录
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-800">
      <div className="text-white text-center">
        <h1 className="text-4xl mb-4">游戏主界面</h1>
        <p className="text-xl">游戏已成功加载！</p>
        <button 
          className="game-btn game-btn-primary mt-8"
          onClick={() => setView('login')}
        >
          返回登录
        </button>
      </div>
    </div>
  );
}

export default App;