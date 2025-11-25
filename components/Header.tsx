import React from 'react';
import { ChevronLeft, Wifi, WifiOff } from 'lucide-react';

interface HeaderProps {
  title?: string;
  onBack?: () => void;
  online?: boolean;
  setOnline?: (val: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({ title, onBack, online, setOnline }) => {
  return (
    <div className="p-4 flex items-center justify-between bg-transparent">
      {onBack ? (
        <button onClick={onBack} className="p-2 rounded-full bg-slate-900/50 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors">
          <ChevronLeft size={24} />
        </button>
      ) : <div className="w-10" />}

      {title && <h1 className="text-lg font-semibold tracking-wide text-white">{title}</h1>}

      {setOnline ? (
        <button 
          onClick={() => setOnline(!online)}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
            online ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'bg-slate-800 text-slate-400 border border-slate-700'
          }`}
        >
          {online ? 'Online' : 'Offline'}
          <div className={`w-2 h-2 rounded-full ${online ? 'bg-cyan-400 animate-pulse' : 'bg-slate-500'}`} />
        </button>
      ) : <div className="w-10" />}
    </div>
  );
};