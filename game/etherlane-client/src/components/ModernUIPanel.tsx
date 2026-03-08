import { ReactNode } from 'react';

interface ModernUIPanelProps {
  title?: string;
  children: ReactNode;
  className?: string;
  onClose?: () => void;
  actions?: ReactNode;
}

export function ModernUIPanel({ title, children, className = '', onClose, actions }: ModernUIPanelProps) {
  return (
    <div 
      className={`relative bg-gradient-to-br from-slate-900/95 to-slate-800/95 border border-slate-600/50 rounded-2xl shadow-2xl backdrop-blur-xl overflow-hidden ${className}`}
      style={{
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(148, 163, 184, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.05)'
      }}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />
        <div className="absolute inset-0 opacity-20" 
             style={{
               backgroundImage: 'linear-gradient(45deg, rgba(59, 130, 246, 0.03) 25%, transparent 25%, transparent 50%, rgba(59, 130, 246, 0.03) 50%, rgba(59, 130, 246, 0.03) 75%, transparent 75%, transparent)',
               backgroundSize: '20px 20px'
             }} 
        />
      </div>
      
      {(title || onClose || actions) && (
        <div className="relative flex items-center justify-between px-6 py-4 border-b border-slate-700/50">
          {title && (
            <h2 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              {title}
            </h2>
          )}
          <div className="flex items-center gap-2">
            {actions}
            {onClose && (
              <button
                onClick={onClose}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700/50 transition-all"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        </div>
      )}
      
      <div className="relative p-6">
        {children}
      </div>
    </div>
  );
}
