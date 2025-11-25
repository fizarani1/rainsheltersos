
import React, { useState } from 'react';
import { ViewState } from '../types';
import { ShieldAlert, HeartHandshake, Activity, Zap, X, Info } from 'lucide-react';

interface HomeViewProps {
  onNavigate: (view: ViewState) => void;
}

type ModalType = 'NONE' | 'STATUS' | 'ALERTS' | 'TIPS';

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  const [activeModal, setActiveModal] = useState<ModalType>('NONE');

  const renderModal = () => {
    if (activeModal === 'NONE') return null;

    return (
      <div className="absolute inset-0 z-50 bg-slate-950/95 backdrop-blur-sm p-6 flex flex-col animate-in fade-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            {activeModal === 'STATUS' && <Activity className="text-cyan-400" />}
            {activeModal === 'ALERTS' && <Zap className="text-amber-400" />}
            {activeModal === 'TIPS' && <ShieldAlert className="text-emerald-400" />}
            {activeModal === 'STATUS' ? 'System Status' : activeModal === 'ALERTS' ? 'Live Alerts' : 'Safety Tips'}
          </h2>
          <button onClick={() => setActiveModal('NONE')} className="p-2 bg-slate-800 rounded-full hover:bg-slate-700 transition-colors">
            <X size={20} className="text-slate-300" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto space-y-4">
          {activeModal === 'STATUS' && (
            <>
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                  <span className="text-slate-200">Server Connection</span>
                </div>
                <span className="text-emerald-500 text-sm font-mono">ONLINE</span>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                  <span className="text-slate-200">GPS Signal</span>
                </div>
                <span className="text-emerald-500 text-sm font-mono">STRONG</span>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-cyan-500"></div>
                  <span className="text-slate-200">Shelter Database</span>
                </div>
                <span className="text-cyan-500 text-sm font-mono">SYNCED</span>
              </div>
            </>
          )}

          {activeModal === 'ALERTS' && (
             <>
                <div className="p-4 rounded-xl bg-amber-900/20 border border-amber-900/50 flex gap-3">
                    <Zap className="text-amber-500 shrink-0" size={20} />
                    <div>
                        <h4 className="text-amber-500 font-semibold text-sm mb-1">Flash Flood Warning</h4>
                        <p className="text-amber-100/80 text-xs">Heavy rain expected in Korangi and Defence areas. Seek higher ground immediately.</p>
                    </div>
                </div>
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-xs text-slate-400 block mb-1">Today, 10:30 AM</span>
                    <p className="text-slate-200 text-sm">Emergency relief trucks dispatched to Zone B.</p>
                </div>
             </>
          )}

          {activeModal === 'TIPS' && (
            <>
               <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/30 transition-colors">
                   <h4 className="text-emerald-400 font-semibold mb-2 flex items-center gap-2"><Info size={16}/> Electrical Safety</h4>
                   <p className="text-slate-300 text-sm">Do not touch electrical equipment if you are wet or standing in water. Turn off mains if safe.</p>
               </div>
               <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/30 transition-colors">
                   <h4 className="text-emerald-400 font-semibold mb-2 flex items-center gap-2"><Info size={16}/> Walking in Water</h4>
                   <p className="text-slate-300 text-sm">Avoid walking through moving water. Six inches of moving water can make you fall.</p>
               </div>
               <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/30 transition-colors">
                   <h4 className="text-emerald-400 font-semibold mb-2 flex items-center gap-2"><Info size={16}/> Vehicle Safety</h4>
                   <p className="text-slate-300 text-sm">Do not drive into flooded areas. If floodwaters rise around your car, abandon it and move to higher ground.</p>
               </div>
            </>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="flex-1 flex flex-col p-6 relative">
      {renderModal()}

      {/* Header Area */}
      <div className="mt-8 mb-12 flex flex-col items-center text-center space-y-6">
        
        {/* Logo Container - Rounded Square */}
        <div className="w-48 h-48 rounded-[45px] bg-[#1a202c] shadow-2xl flex items-center justify-center relative overflow-hidden border border-slate-800/50">
            
            {/* SVG Logo - Exact Reference Match */}
            <svg width="70%" height="70%" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <linearGradient id="dropGradient" x1="50" y1="20" x2="50" y2="70" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#22d3ee" />
                        <stop offset="100%" stopColor="#0891b2" />
                    </linearGradient>
                </defs>

                {/* Perspective Ripples (Ellipses) */}
                {/* Outer Ripple */}
                <ellipse cx="50" cy="78" rx="38" ry="12" stroke="#0ea5e9" strokeWidth="2.5" opacity="0.3" />
                
                {/* Middle Ripple */}
                <ellipse cx="50" cy="78" rx="28" ry="9" stroke="#06b6d4" strokeWidth="3" opacity="0.6" />
                
                {/* Inner Ripple */}
                <ellipse cx="50" cy="78" rx="18" ry="6" stroke="#22d3ee" strokeWidth="3.5" opacity="0.9" />

                {/* Droplet - Centered above ripples */}
                <path 
                    d="M 50 25 C 50 25 70 50 70 62 A 20 20 0 1 1 30 62 C 30 50 50 25 50 25 Z" 
                    fill="url(#dropGradient)"
                />
            </svg>
        </div>
        
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Rain Shelter</h1>
          <p className="text-slate-400 text-sm max-w-[200px] leading-relaxed">Your safety companion during urban flooding</p>
        </div>
      </div>

      {/* Main Actions */}
      <div className="space-y-4 mb-auto">
        <div 
          onClick={() => onNavigate(ViewState.SOS)}
          className="group relative overflow-hidden p-6 bg-slate-900 border border-slate-800 rounded-2xl cursor-pointer transition-all hover:border-cyan-500/30 hover:bg-slate-800 active:scale-98"
        >
          <div className="absolute right-0 top-0 p-4 opacity-[0.03] group-hover:opacity-10 transition-opacity">
            <ShieldAlert size={80} />
          </div>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-cyan-500/10 rounded-xl text-cyan-400 group-hover:scale-105 transition-transform">
              <ShieldAlert size={28} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">I Need Help</h3>
              <p className="text-slate-400 text-xs mt-1">Stuck in flooding? Get rescue instantly</p>
            </div>
            <div className="ml-auto text-slate-600 group-hover:text-cyan-500 transition-colors">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
            </div>
          </div>
        </div>

        <div 
           onClick={() => onNavigate(ViewState.REGISTER)}
           className="group relative overflow-hidden p-6 bg-slate-900 border border-slate-800 rounded-2xl cursor-pointer transition-all hover:border-cyan-500/30 hover:bg-slate-800 active:scale-98"
        >
          <div className="absolute right-0 top-0 p-4 opacity-[0.03] group-hover:opacity-10 transition-opacity">
             <HeartHandshake size={80} />
          </div>
          <div className="flex items-center gap-4">
             <div className="p-3 bg-cyan-500/10 rounded-xl text-cyan-400 group-hover:scale-105 transition-transform">
                <HeartHandshake size={28} />
             </div>
             <div>
               <h3 className="text-xl font-bold text-white">I Can Help</h3>
               <p className="text-slate-400 text-xs mt-1">NGOs, cafes offering shelter</p>
             </div>
             <div className="ml-auto text-slate-600 group-hover:text-cyan-500 transition-colors">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Stats/Nav */}
      <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800/50">
        <div 
            onClick={() => setActiveModal('STATUS')}
            className="flex flex-col items-center gap-2 text-slate-500 hover:text-cyan-400 transition-colors cursor-pointer active:scale-95"
        >
          <div className="p-2 rounded-lg bg-slate-900/50">
            <Activity size={20} />
          </div>
        </div>
        <div 
            onClick={() => setActiveModal('ALERTS')}
            className="flex flex-col items-center gap-2 text-slate-500 hover:text-cyan-400 transition-colors cursor-pointer active:scale-95"
        >
          <div className="p-2 rounded-lg bg-slate-900/50">
             <Zap size={20} />
          </div>
        </div>
         <div 
            onClick={() => setActiveModal('TIPS')}
            className="flex flex-col items-center gap-2 text-slate-500 hover:text-cyan-400 transition-colors cursor-pointer active:scale-95"
        >
          <div className="p-2 rounded-lg bg-slate-900/50">
             <ShieldAlert size={20} />
          </div>
        </div>
      </div>
    </div>
  );
};
