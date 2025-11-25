import React, { useState, useEffect } from 'react';
import { ViewState, Location, SOSStatus, SOSStage } from '../types';
import { Header } from '../components/Header';
import { Shield, LayoutGrid, CloudDownload, X, Radio, Check, Loader2, CheckCircle2, Send, Truck, MapPin } from 'lucide-react';
import { firebaseService } from '../services/firebaseService'; // UPDATED IMPORT
import { getSafetyAdvice } from '../services/geminiService';

interface SOSViewProps {
  onBack: () => void;
  isOnline: boolean;
  setOnline: (val: boolean) => void;
  location: Location | null;
  onNavigate: (view: ViewState) => void;
}

export const SOSView: React.FC<SOSViewProps> = ({ onBack, isOnline, setOnline, location, onNavigate }) => {
  const [sosStatus, setSosStatus] = useState<SOSStatus>({ active: false, stage: 'IDLE' });
  const [isSending, setIsSending] = useState(false);
  const [showUpdates, setShowUpdates] = useState(false);
  
  // Offline Map State
  const [downloadingMap, setDownloadingMap] = useState(false);
  const [mapDownloaded, setMapDownloaded] = useState(false);

  // Subscribe to real-time updates
  useEffect(() => {
    const unsubscribe = firebaseService.subscribeToSOS((status) => {
        setSosStatus(status);
    });
    return () => unsubscribe();
  }, []);

  const toggleSOS = async () => {
    if (sosStatus.active) {
        // Cancel SOS
        firebaseService.setSOSStatus(false, location || undefined);
    } else {
        // Activate SOS
        setIsSending(true);
        // The service handles the stage transitions
        await firebaseService.sendHelpRequest(location || undefined);
        setIsSending(false);
        getSafetyAdvice(); // Fetch advice in background
    }
  };

  const handleDownloadMap = () => {
    setDownloadingMap(true);
    // Simulate download
    setTimeout(() => {
        setDownloadingMap(false);
        setMapDownloaded(true);
    }, 2500);
  };

  const renderStatusStep = (stepStage: SOSStage, label: string, icon: React.ReactNode, isLast = false) => {
    const stages: SOSStage[] = ['IDLE', 'SENDING', 'SENT', 'RECEIVED', 'DISPATCHED'];
    const currentIdx = stages.indexOf(sosStatus.stage);
    const stepIdx = stages.indexOf(stepStage);
    
    const isActive = currentIdx >= stepIdx;
    const isCurrent = currentIdx === stepIdx;

    return (
        <div className="flex items-start gap-3 relative pb-6">
            {!isLast && <div className={`absolute left-[11px] top-6 bottom-0 w-0.5 ${isActive && !isCurrent ? 'bg-emerald-500' : 'bg-slate-800'}`} />}
            
            <div className={`z-10 w-6 h-6 rounded-full flex items-center justify-center border transition-colors duration-500
                ${isActive 
                    ? 'bg-emerald-500/20 border-emerald-500 text-emerald-500' 
                    : 'bg-slate-900 border-slate-700 text-slate-600'
                }
                ${isCurrent && sosStatus.active ? 'animate-pulse ring-2 ring-emerald-500/30' : ''}
            `}>
                {isActive ? <Check size={12} /> : <div className="w-1.5 h-1.5 rounded-full bg-slate-700" />}
            </div>
            
            <div className="flex-1 -mt-1">
                <h4 className={`text-sm font-medium transition-colors ${isActive ? 'text-white' : 'text-slate-500'}`}>{label}</h4>
                {isCurrent && sosStatus.active && (
                    <p className="text-xs text-emerald-400 mt-0.5 animate-in fade-in slide-in-from-left-2">
                        {sosStatus.message}
                    </p>
                )}
            </div>
            {isActive && isCurrent && stepStage === 'DISPATCHED' && sosStatus.eta && (
                <div className="px-2 py-1 bg-emerald-500/10 rounded text-emerald-400 text-xs font-bold border border-emerald-500/20">
                    {sosStatus.eta}
                </div>
            )}
        </div>
    );
  };

  return (
    <div className="flex flex-col h-full relative overflow-hidden bg-[#0B1426]">
        {/* Updates Modal */}
        {showUpdates && (
            <div className="absolute inset-0 z-50 bg-slate-950/95 backdrop-blur-sm flex flex-col p-6 animate-in fade-in duration-200">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        <Radio className="text-amber-400 animate-pulse" size={24} />
                        Live Updates
                    </h3>
                    <button onClick={() => setShowUpdates(false)} className="p-2 bg-slate-800 rounded-full">
                        <X size={20} />
                    </button>
                </div>
                <div className="space-y-4 overflow-y-auto">
                    <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                        <span className="text-xs text-slate-400">Just now • Emergency Broadcast</span>
                        <p className="text-white mt-1 text-sm">Heavy rainfall expected in Zone A. Relief camps set up at Clifton Community Hall.</p>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                        <span className="text-xs text-slate-400">1 hour ago • System</span>
                        <p className="text-white mt-1 text-sm mb-3">Offline maps package is available. Download to navigate without internet.</p>
                        
                        {mapDownloaded ? (
                            <div className="w-full py-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-lg flex items-center justify-center gap-2 text-emerald-400 text-sm font-medium animate-in fade-in duration-300">
                                <CheckCircle2 size={16} />
                                <span>Offline Map Ready</span>
                            </div>
                        ) : (
                             <button 
                                onClick={handleDownloadMap}
                                disabled={downloadingMap}
                                className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 active:bg-slate-700 border border-slate-700 hover:border-slate-600 rounded-lg flex items-center justify-center gap-2 text-cyan-400 transition-all text-sm font-medium disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {downloadingMap ? (
                                    <>
                                        <Loader2 size={16} className="animate-spin" />
                                        <span>Downloading (45%)...</span>
                                    </>
                                ) : (
                                    <>
                                        <CloudDownload size={16} />
                                        <span>Download Map (15 MB)</span>
                                    </>
                                )}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        )}

      <Header 
        onBack={onBack}
        online={isOnline}
        setOnline={setOnline}
      />

      <div className="flex-1 flex flex-col items-center px-6 pt-4">
        
        {/* Header Text */}
        <div className="text-center space-y-2 mb-10">
            <h2 className="text-2xl font-bold text-white tracking-wide">
                {sosStatus.active ? "SOS Signal Active" : "Stay Calm, Help is Near"}
            </h2>
            <p className="text-sm text-slate-400 font-light">
                {sosStatus.active ? "Do not close the app. Tracking is live." : "We're here to help you get to safety"}
            </p>
        </div>

        {/* SOS BUTTON */}
        <div className="relative mb-10">
            {/* Active Ripples */}
            {sosStatus.active && !isSending && (
                <>
                 <div className="absolute inset-0 bg-cyan-500/30 rounded-full animate-ping-slow"></div>
                 <div className="absolute inset-[-15px] bg-cyan-500/20 rounded-full animate-pulse"></div>
                </>
            )}
            
            <button 
                onClick={toggleSOS}
                disabled={isSending}
                className={`relative z-10 w-56 h-56 rounded-full flex flex-col items-center justify-center transition-all duration-300 shadow-2xl 
                ${sosStatus.active 
                    ? 'bg-gradient-to-b from-red-500 to-red-700 shadow-[0_0_50px_rgba(239,68,68,0.5)]' 
                    : 'bg-gradient-to-b from-[#22d3ee] to-[#0284c7] shadow-[0_10px_40px_-10px_rgba(6,182,212,0.6)]'
                } ${isSending ? 'cursor-wait opacity-90' : 'hover:scale-105 active:scale-95'}`}
            >
                {isSending || sosStatus.stage === 'SENDING' ? (
                   <div className="flex flex-col items-center animate-pulse">
                      <Loader2 className="w-10 h-10 text-white animate-spin mb-2" />
                      <span className="text-sm font-bold text-white tracking-wider">CONNECTING...</span>
                   </div>
                ) : (
                   <>
                      <Shield size={64} strokeWidth={1.5} className="text-white mb-3 fill-white/10" />
                      <span className="text-3xl font-bold text-white tracking-wider">
                        {sosStatus.active ? 'CANCEL' : 'SOS'}
                      </span>
                      <span className="text-sm text-white/90 font-medium mt-1">
                        {sosStatus.active ? 'Live Signal' : 'Tap for Help'}
                      </span>
                   </>
                )}
            </button>
        </div>

        {/* Info Text */}
        <div className="w-64 text-center mb-8">
             <p className="text-slate-400 text-sm leading-relaxed">
                {sosStatus.active 
                    ? "Signal broadcasting to nearby rescue units." 
                    : "Tap the button to share your location and alert nearby rescuers"
                }
             </p>
        </div>

        {/* Active Status Overlay (If Active) */}
        {sosStatus.active && (
            <div className="w-full max-w-sm mb-6 bg-slate-900/80 rounded-2xl border border-slate-800 p-5 backdrop-blur-sm animate-in fade-in slide-in-from-bottom-4">
                 <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Real-time Status</h3>
                 <div className="pl-2">
                    {renderStatusStep('SENT', 'Location Sent', <Send size={14} />)}
                    {renderStatusStep('RECEIVED', 'Acknowledged by HQ', <CheckCircle2 size={14} />)}
                    {renderStatusStep('DISPATCHED', 'Rescuers En Route', <Truck size={14} />, true)}
                 </div>

                 {sosStatus.stage === 'DISPATCHED' && (
                    <button 
                        onClick={() => onNavigate(ViewState.SHELTERS)}
                        className="w-full mt-5 py-3 bg-cyan-950/50 hover:bg-cyan-900/50 text-cyan-400 rounded-xl flex items-center justify-center gap-2 text-sm font-semibold transition-all border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.1)] active:scale-98"
                    >
                        <MapPin size={16} />
                        Get Directions to Shelter
                    </button>
                 )}
            </div>
        )}

        {/* Bottom Cards */}
        {!sosStatus.active && (
            <div className="w-full space-y-3 mt-auto mb-6">
                <button 
                    onClick={() => onNavigate(ViewState.MAP)}
                    className="w-full p-4 rounded-xl bg-[#1e293b]/80 border border-slate-700/50 flex items-center justify-between group hover:bg-[#1e293b] hover:border-slate-600 transition-all"
                >
                    <div className="flex items-center gap-4">
                        <div className="p-2.5 bg-blue-500/10 rounded-lg text-blue-400">
                            <LayoutGrid size={24} />
                        </div>
                        <div className="text-left">
                            <h3 className="text-white font-semibold text-base">View Map</h3>
                            <p className="text-slate-400 text-xs">See nearby shelters</p>
                        </div>
                    </div>
                    <div className="text-slate-600 group-hover:text-slate-400">
                         <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                    </div>
                </button>

                <button 
                    onClick={() => setShowUpdates(true)}
                    className="w-full p-4 rounded-xl bg-[#1e293b]/80 border border-slate-700/50 flex items-center justify-between group hover:bg-[#1e293b] hover:border-slate-600 transition-all"
                >
                    <div className="flex items-center gap-4">
                        <div className="p-2.5 bg-cyan-500/10 rounded-lg text-cyan-400">
                            <CloudDownload size={24} />
                        </div>
                        <div className="text-left">
                            <h3 className="text-white font-semibold text-base">Offline Updates</h3>
                            <p className="text-slate-400 text-xs">Recent ping updates</p>
                        </div>
                    </div>
                    <div className="text-slate-600 group-hover:text-slate-400">
                         <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                    </div>
                </button>
            </div>
        )}

      </div>
    </div>
  );
};