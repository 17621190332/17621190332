import { useState, useEffect } from 'react';
import { Game3D } from './Game3D';
import { audioManager } from './AudioManager';

function App() {
  useEffect(() => {
    audioManager.init();
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <div className="p-4 bg-gray-800 text-white">
        <h1>测试Game3D组件</h1>
      </div>
      <div className="flex-1" style={{ minHeight: '500px' }}>
        <Game3D />
      </div>
    </div>
  );
}

export default App;