import React, { useEffect, useState } from 'react';
import { Header } from '../components/Header';
import { Location, Shelter } from '../types';
import { findNearbyShelters } from '../services/geminiService';
import { MapPin, Heart, Search } from 'lucide-react';

interface Props {
  onBack: () => void;
  location: Location | null;
}

export const ShelterListView: React.FC<Props> = ({ onBack, location }) => {
  const [shelters, setShelters] = useState<Shelter[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const lat = location?.lat || 24.8607;
      const lng = location?.lng || 67.0011;
      const data = await findNearbyShelters(lat, lng);
      setShelters(data);
      setLoading(false);
    };
    loadData();
  }, [location]);

  const handleGetDirections = (address: string) => {
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
    window.open(url, '_blank');
  };

  const filteredShelters = shelters.filter(s => {
    const q = searchQuery.toLowerCase();
    return s.name.toLowerCase().includes(q) || s.address.toLowerCase().includes(q);
  });

  return (
    <div className="flex flex-col h-full bg-[#020617]">
      <Header title="Live Map" onBack={onBack} online={true} />
      
      <div className="px-6 pb-2">
        <h2 className="text-2xl font-bold text-white mb-4">Find nearby shelters and rescuers</h2>
        
        {/* Search */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 flex items-center mb-6 focus-within:border-cyan-500/50 transition-colors">
            <Search size={20} className="text-slate-500 mr-3" />
            <input 
                type="text" 
                placeholder="Search for any location..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent border-none outline-none text-white placeholder-slate-500 text-sm w-full font-medium"
            />
        </div>

        {/* Legend */}
        <div className="flex justify-center items-center gap-4 mb-8 text-[11px] font-medium text-slate-400">
            <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]"></div>
                You
            </div>
            <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.5)]"></div>
                Shelters
            </div>
            <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]"></div>
                SOS
            </div>
            <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-yellow-400 shadow-[0_0_8px_rgba(250,204,21,0.5)]"></div>
                Search
            </div>
        </div>

        <h3 className="text-white font-bold text-lg mb-4">
            Nearby Rescuers & Shelters ({filteredShelters.length})
        </h3>
      </div>

      <div className="flex-1 px-6 pb-6 overflow-y-auto space-y-4">
        {loading ? (
            <div className="space-y-4">
                {[1, 2].map(i => <div key={i} className="h-36 bg-slate-900 rounded-xl animate-pulse" />)}
            </div>
        ) : (
            <>
                {filteredShelters.map((shelter) => (
                    <div key={shelter.id} className="bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-700 transition-all">
                        <div className="p-4 flex justify-between items-start">
                            <div className="flex gap-4">
                                <div className="w-12 h-12 rounded-xl bg-[#083344] flex items-center justify-center text-cyan-400 border border-cyan-900/30">
                                    <Heart size={22} fill="currentColor" />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold text-lg leading-snug mb-1">{shelter.name}</h4>
                                    <p className="text-slate-500 text-xs font-medium">{shelter.type} Shelter</p>
                                </div>
                            </div>
                            <span className="text-slate-400 text-sm font-semibold">{shelter.distance}</span>
                        </div>
                        
                        <div className="px-4 pb-4">
                            <button 
                                onClick={() => handleGetDirections(shelter.address)}
                                className="w-full py-3 bg-[#1e293b] hover:bg-[#334155] text-cyan-400 rounded-xl flex items-center justify-center gap-2 text-sm font-semibold transition-all border border-slate-700/50 hover:border-cyan-500/30 active:scale-98"
                            >
                                <MapPin size={16} />
                                Get Directions
                            </button>
                        </div>
                    </div>
                ))}

                {filteredShelters.length === 0 && (
                    <div className="text-center py-10">
                        <p className="text-slate-500 text-sm">No shelters found.</p>
                    </div>
                )}
            </>
        )}
      </div>
    </div>
  );
};