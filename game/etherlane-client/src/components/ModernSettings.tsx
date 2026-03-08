import { useState } from 'react';
import { ModernUIPanel } from './ModernUIPanel';

interface GameSettings {
  graphicsQuality: 'low' | 'medium' | 'high' | 'epic';
  resolution: '720p' | '1080p' | '2k' | '4k';
  fpsLimit: 30 | 60 | 120 | 144;
  masterVolume: number;
  musicVolume: number;
  sfxVolume: number;
  ambientVolume: number;
  showDamageNumbers: boolean;
  showMinimap: boolean;
  showQuestTracker: boolean;
  touchControlsEnabled: boolean;
  language: 'zh-CN' | 'en-US';
  cameraShake: boolean;
  motionBlur: boolean;
  antiAliasing: boolean;
  showFPS: boolean;
  mapControlMode: 'click' | 'wasd' | 'joystick' | 'auto';
}

interface ModernSettingsProps {
  settings: GameSettings;
  onUpdate: (settings: Partial<GameSettings>) => void;
  onClose?: () => void;
}

const DEFAULT_SETTINGS: GameSettings = {
  graphicsQuality: 'medium',
  resolution: '1080p',
  fpsLimit: 60,
  masterVolume: 0.7,
  musicVolume: 0.5,
  sfxVolume: 0.7,
  ambientVolume: 0.4,
  showDamageNumbers: true,
  showMinimap: true,
  showQuestTracker: true,
  touchControlsEnabled: false,
  language: 'zh-CN',
  cameraShake: true,
  motionBlur: false,
  antiAliasing: true,
  showFPS: false,
  mapControlMode: 'auto',
};

export function ModernSettings({ 
  settings = DEFAULT_SETTINGS, 
  onUpdate, 
  onClose 
}: ModernSettingsProps) {
  const [activeTab, setActiveTab] = useState<'graphics' | 'audio' | 'controls' | 'gameplay'>('graphics');

  const tabs = [
    { id: 'graphics' as const, label: '画面', icon: '🎨' },
    { id: 'audio' as const, label: '音效', icon: '🔊' },
    { id: 'controls' as const, label: '控制', icon: '🎮' },
    { id: 'gameplay' as const, label: '游戏', icon: '⚙️' },
  ];

  const QUALITY_OPTIONS = [
    { value: 'low', label: '标准' },
    { value: 'medium', label: '高清' },
    { value: 'high', label: '超清' },
    { value: 'epic', label: '史诗' },
  ];

  const RESOLUTION_OPTIONS = [
    { value: '720p', label: '720P' },
    { value: '1080p', label: '1080P' },
    { value: '2k', label: '2K' },
    { value: '4k', label: '4K' },
  ];

  const FPS_OPTIONS = [30, 60, 120, 144];

  const LANGUAGE_OPTIONS = [
    { value: 'zh-CN', label: '简体中文' },
    { value: 'en-US', label: 'English' },
  ];

  const keyBindings = [
    { key: 'WASD', action: '移动' },
    { key: '鼠标右键', action: '旋转视角' },
    { key: '鼠标滚轮', action: '缩放视角' },
    { key: '1-5', action: '释放技能' },
    { key: 'Tab', action: '选择目标' },
    { key: 'F', action: '与NPC对话' },
    { key: 'I', action: '打开背包' },
    { key: 'L', action: '打开任务日志' },
    { key: 'M', action: '打开地图' },
    { key: 'Esc', action: '打开设置菜单' },
    { key: 'Shift', action: '快跑' },
    { key: '空格', action: '跳跃' },
  ];

  const Slider = ({ 
    label, 
    value, 
    onChange, 
    min = 0, 
    max = 1, 
    step = 0.05,
    icon 
  }: { 
    label: string; 
    value: number; 
    onChange: (v: number) => void;
    min?: number;
    max?: number;
    step?: number;
    icon?: string;
  }) => (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {icon && <span className="text-lg">{icon}</span>}
          <span className="text-sm font-medium text-slate-200">{label}</span>
        </div>
        <span className="text-sm text-blue-400 font-mono">{Math.round(value * 100)}%</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
      />
      <div className="flex justify-between text-xs text-slate-500">
        <span>0%</span>
        <span>50%</span>
        <span>100%</span>
      </div>
    </div>
  );

  const Toggle = ({ 
    label, 
    checked, 
    onChange,
    description,
    icon 
  }: { 
    label: string; 
    checked: boolean; 
    onChange: (v: boolean) => void;
    description?: string;
    icon?: string;
  }) => (
    <button
      onClick={() => onChange(!checked)}
      className={`
        w-full flex items-center justify-between p-4 rounded-xl transition-all
        ${checked 
          ? 'bg-blue-600/20 border border-blue-500/30' 
          : 'bg-slate-800/50 border border-slate-700/50 hover:bg-slate-700/50'
        }
      `}
    >
      <div className="flex items-center gap-3">
        {icon && <span className="text-xl">{icon}</span>}
        <div className="text-left">
          <span className="text-sm font-medium text-slate-200 block">{label}</span>
          {description && <span className="text-xs text-slate-500">{description}</span>}
        </div>
      </div>
      <div className={`
        w-12 h-6 rounded-full transition-colors relative
        ${checked ? 'bg-blue-500' : 'bg-slate-600'}
      `}>
        <div className={`
          absolute top-1 w-4 h-4 bg-white rounded-full transition-transform
          ${checked ? 'left-7' : 'left-1'}
        `} />
      </div>
    </button>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <ModernUIPanel 
        title="设置" 
        onClose={onClose}
        className="w-full max-w-3xl"
      >
        <div className="flex gap-1 mb-6 border-b border-slate-700/50 pb-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-t-lg text-sm font-medium transition-all
                ${activeTab === tab.id
                  ? 'bg-slate-800/50 text-blue-400 border-t border-l border-r border-slate-700/50'
                  : 'text-slate-400 hover:text-slate-300 hover:bg-slate-800/30'
                }
              `}
            >
              <span>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        <div className="space-y-6">
          {activeTab === 'graphics' && (
            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                  <span className="text-lg">🖼️</span>
                  画质设置
                </h3>
                
                <div className="space-y-3">
                  <div>
                    <label className="text-sm text-slate-400 mb-2 block">画质预设</label>
                    <div className="grid grid-cols-4 gap-2">
                      {QUALITY_OPTIONS.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => onUpdate({ graphicsQuality: option.value as any })}
                          className={`
                            py-2 px-3 rounded-lg text-sm font-medium transition-all
                            ${settings.graphicsQuality === option.value
                              ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                              : 'bg-slate-800/50 text-slate-400 hover:bg-slate-700/50'
                            }
                          `}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-sm text-slate-400 mb-2 block">渲染分辨率</label>
                    <div className="grid grid-cols-4 gap-2">
                      {RESOLUTION_OPTIONS.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => onUpdate({ resolution: option.value as any })}
                          className={`
                            py-2 px-3 rounded-lg text-sm font-medium transition-all
                            ${settings.resolution === option.value
                              ? 'bg-blue-600/50 text-blue-300 border border-blue-500/50'
                              : 'bg-slate-800/50 text-slate-400 hover:bg-slate-700/50'
                            }
                          `}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-sm text-slate-400 mb-2 block">帧率限制</label>
                    <div className="grid grid-cols-4 gap-2">
                      {FPS_OPTIONS.map((fps) => (
                        <button
                          key={fps}
                          onClick={() => onUpdate({ fpsLimit: fps as any })}
                          className={`
                            py-2 px-3 rounded-lg text-sm font-medium transition-all
                            ${settings.fpsLimit === fps
                              ? 'bg-blue-600/50 text-blue-300 border border-blue-500/50'
                              : 'bg-slate-800/50 text-slate-400 hover:bg-slate-700/50'
                            }
                          `}
                        >
                          {fps} FPS
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                  <span className="text-lg">✨</span>
                  视觉效果
                </h3>
                <div className="grid gap-3">
                  <Toggle
                    label="抗锯齿"
                    checked={settings.antiAliasing}
                    onChange={(v) => onUpdate({ antiAliasing: v })}
                    description="平滑边缘，提升画质"
                    icon="🔲"
                  />
                  <Toggle
                    label="动态模糊"
                    checked={settings.motionBlur}
                    onChange={(v) => onUpdate({ motionBlur: v })}
                    description="移动时产生模糊效果"
                    icon="🌀"
                  />
                  <Toggle
                    label="相机震动"
                    checked={settings.cameraShake}
                    onChange={(v) => onUpdate({ cameraShake: v })}
                    description="受击时产生震动效果"
                    icon="📳"
                  />
                  <Toggle
                    label="显示FPS"
                    checked={settings.showFPS}
                    onChange={(v) => onUpdate({ showFPS: v })}
                    description="在屏幕右上角显示帧率"
                    icon="⚡"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'audio' && (
            <div className="space-y-6">
              <div className="space-y-6">
                <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                  <span className="text-lg">🔊</span>
                  音量控制
                </h3>
                
                <Slider
                  label="主音量"
                  icon="🔊"
                  value={settings.masterVolume}
                  onChange={(v) => onUpdate({ masterVolume: v })}
                />
                
                <div className="pl-8 space-y-6">
                  <Slider
                    label="音乐"
                    icon="🎵"
                    value={settings.musicVolume}
                    onChange={(v) => onUpdate({ musicVolume: v })}
                  />
                  <Slider
                    label="音效"
                    icon="🔔"
                    value={settings.sfxVolume}
                    onChange={(v) => onUpdate({ sfxVolume: v })}
                  />
                  <Slider
                    label="环境音"
                    icon="🌲"
                    value={settings.ambientVolume}
                    onChange={(v) => onUpdate({ ambientVolume: v })}
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'controls' && (
            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                  <span className="text-lg">⌨️</span>
                  按键说明
                </h3>
                
                <div className="grid grid-cols-2 gap-2">
                  {keyBindings.map((binding, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-slate-800/50 border border-slate-700/50">
                      <span className="text-xs text-slate-400">{binding.action}</span>
                      <span className="px-3 py-1 rounded bg-slate-700/50 text-yellow-300 font-mono text-xs border border-slate-600/50">
                        {binding.key}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                  <span className="text-lg">📱</span>
                  触摸控制
                </h3>
                <Toggle
                  label="启用触摸控制"
                  checked={settings.touchControlsEnabled}
                  onChange={(v) => onUpdate({ touchControlsEnabled: v })}
                  description="在移动设备上启用虚拟摇杆"
                  icon="👆"
                />
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                  <span className="text-lg">🗺️</span>
                  地图控制
                </h3>
                <div>
                  <label className="text-sm text-slate-400 mb-2 block">控制方式</label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { value: 'auto', label: '自动', desc: '根据设备自动选择' },
                      { value: 'click', label: '点击', desc: '点击区域移动' },
                      { value: 'wasd', label: 'WASD', desc: '键盘控制' },
                      { value: 'joystick', label: '摇杆', desc: '虚拟摇杆控制' }
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => onUpdate({ mapControlMode: option.value as any })}
                        className={`
                          py-2 px-3 rounded-lg text-sm font-medium transition-all text-left
                          ${settings.mapControlMode === option.value
                            ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                            : 'bg-slate-800/50 text-slate-400 hover:bg-slate-700/50'
                          }
                        `}
                      >
                        <div className="font-medium">{option.label}</div>
                        <div className="text-xs opacity-70">{option.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'gameplay' && (
            <div className="space-y-6">
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                  <span className="text-lg">🌐</span>
                  语言
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {LANGUAGE_OPTIONS.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => onUpdate({ language: option.value as any })}
                      className={`
                        py-3 px-4 rounded-lg text-sm font-medium transition-all text-left
                        ${settings.language === option.value
                          ? 'bg-gradient-to-r from-blue-600/30 to-purple-600/30 text-blue-300 border border-blue-500/30'
                          : 'bg-slate-800/50 text-slate-400 hover:bg-slate-700/50 border border-slate-700/50'
                        }
                      `}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                  <span className="text-lg">👁️</span>
                  界面显示
                </h3>
                <div className="grid gap-3">
                  <Toggle
                    label="显示伤害数字"
                    checked={settings.showDamageNumbers}
                    onChange={(v) => onUpdate({ showDamageNumbers: v })}
                    description="在战斗中显示伤害数值"
                    icon="💥"
                  />
                  <Toggle
                    label="显示小地图"
                    checked={settings.showMinimap}
                    onChange={(v) => onUpdate({ showMinimap: v })}
                    description="在屏幕右上角显示小地图"
                    icon="🗺️"
                  />
                  <Toggle
                    label="显示任务追踪"
                    checked={settings.showQuestTracker}
                    onChange={(v) => onUpdate({ showQuestTracker: v })}
                    description="在屏幕右侧显示当前任务"
                    icon="📋"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-between mt-8 pt-6 border-t border-slate-700/50">
          <button
            onClick={() => onUpdate(DEFAULT_SETTINGS)}
            className="px-6 py-2 rounded-lg bg-slate-700/50 text-slate-300 hover:bg-slate-600/50 transition-colors"
          >
            恢复默认
          </button>
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="px-6 py-2 rounded-lg bg-slate-700/50 text-slate-300 hover:bg-slate-600/50 transition-colors"
            >
              取消
            </button>
            <button
              onClick={onClose}
              className="px-6 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-500 hover:to-purple-500 transition-all font-semibold"
            >
              保存并关闭
            </button>
          </div>
        </div>
      </ModernUIPanel>
    </div>
  );
}
