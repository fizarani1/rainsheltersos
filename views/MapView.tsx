import React, { useState } from 'react';
import { Header } from '../components/Header';
import { Location } from '../types';
import { MapPin, Navigation, Search } from 'lucide-react';

interface Props {
  onBack: () => void;
  location: Location | null;
}

export const MapView: React.FC<Props> = ({ onBack, location }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
        const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(searchQuery)}`;
        window.open(url, '_blank');
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#020617]">
      <Header title="Live Map" onBack={onBack} online={true} />

      <div className="px-6 pb-6 flex flex-col h-full">
        {/* Title Section */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-white mb-4">Find nearby shelters and rescuers</h2>
          
          <form onSubmit={handleSearch} className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center shadow-sm focus-within:border-cyan-500/50 transition-colors">
              <Search className="w-5 h-5 text-slate-500 mr-3" />
              <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for any location..." 
                  className="bg-transparent border-none outline-none text-white placeholder-slate-500 text-sm w-full font-medium"
              />
          </form>
        </div>

        {/* Map Container */}
        <div className="flex-1 relative bg-slate-900 rounded-3xl border border-slate-800 overflow-hidden shadow-2xl mb-4">
            
            {/* Map Background Pattern */}
            <div className="absolute inset-0 bg-[#0F172A]" 
                style={{ 
                    backgroundImage: 'radial-gradient(#1e293b 1px, transparent 1px)', 
                    backgroundSize: '24px 24px' 
                }}>
            </div>
            
            {/* Map Roads (Abstract) */}
            <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none">
                <path d="M-50,200 Q150,250 400,150" stroke="#334155" strokeWidth="16" fill="none" />
                <path d="M250,-50 Q200,300 150,600" stroke="#334155" strokeWidth="16" fill="none" />
                <circle cx="280" cy="180" r="40" fill="#1e293b" />
            </svg>

            {/* Pins */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="relative">
                    <div className="w-24 h-24 bg-cyan-500/10 rounded-full animate-pulse absolute -top-8 -left-8 blur-xl"></div>
                    <MapPin size={40} className="text-red-500 fill-red-500/20 relative z-10 drop-shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
                    <div className="absolute -bottom-6 -right-6 text-cyan-400">
                        <MapPin size={32} className="fill-cyan-950 drop-shadow-lg" />
                    </div>
                </div>
            </div>

            {/* Blue dot (You) */}
            <div className="absolute top-1/2 right-12 w-4 h-4 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.6)] animate-pulse"></div>

        </div>
      </div>
    </div>
  );
};