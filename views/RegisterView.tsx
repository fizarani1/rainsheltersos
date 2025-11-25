import React, { useState } from 'react';
import { Header } from '../components/Header';
import { User, Phone, MapPin, Heart, CheckCircle, Truck, Home, LogIn } from 'lucide-react';
import { firebaseService } from '../services/firebaseService'; // UPDATED IMPORT

interface Props {
  onBack: () => void;
}

export const RegisterView: React.FC<Props> = ({ onBack }) => {
  const [viewMode, setViewMode] = useState<'register' | 'login'>('register');
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    type: 'volunteer' as 'volunteer' | 'shelter' | 'medical'
  });
  
  const [loginPhone, setLoginPhone] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState<any>(null);
  const [error, setError] = useState('');

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const success = await firebaseService.registerVolunteer(formData);
    setLoading(false);
    if (success) {
        setLoggedInUser(formData);
        setSubmitted(true);
    } else {
        setError("Failed to register. Please try again.");
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    const user = await firebaseService.loginVolunteer(loginPhone);
    setLoading(false);
    
    if (user) {
        setLoggedInUser(user);
        setSubmitted(true);
    } else {
        setError("Account not found. Please register first.");
    }
  };

  if (submitted && loggedInUser) {
    return (
      <div className="flex flex-col h-full bg-slate-950">
        <Header onBack={onBack} title="Dashboard" />
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center animate-in fade-in duration-500">
          <div className="w-24 h-24 bg-emerald-500/20 rounded-full flex items-center justify-center mb-6 ring-4 ring-emerald-500/10">
            {viewMode === 'register' ? (
                <CheckCircle className="text-emerald-400 w-12 h-12" />
            ) : (
                <User className="text-emerald-400 w-12 h-12" />
            )}
          </div>
          
          <h2 className="text-2xl font-bold text-white mb-2">
            {viewMode === 'register' ? 'Registration Complete!' : `Welcome, ${loggedInUser.name}`}
          </h2>
          
          <div className="bg-slate-900 rounded-xl p-4 border border-slate-800 w-full mb-6">
            <p className="text-slate-400 text-sm mb-2 uppercase tracking-widest font-bold">Current Status</p>
            <div className="flex items-center justify-center gap-2 text-emerald-400 font-semibold bg-emerald-500/10 py-2 rounded-lg">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                Active {loggedInUser.type.toUpperCase()}
            </div>
          </div>

          <p className="text-slate-400 mb-8 text-sm">
            You are now connected to the rescue network. We will alert you at <span className="text-white font-mono">{loggedInUser.phone || loginPhone}</span> when help is needed in your vicinity.
          </p>
          
          <button 
            onClick={onBack}
            className="w-full py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-semibold transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-slate-950">
      <Header title="Rescue Network" onBack={onBack} />
      
      <div className="px-6 pt-2">
        {/* Toggle Switch */}
        <div className="flex p-1 bg-slate-900 rounded-xl mb-6 border border-slate-800">
            <button 
                onClick={() => { setViewMode('register'); setError(''); }}
                className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${viewMode === 'register' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
            >
                New Volunteer
            </button>
            <button 
                onClick={() => { setViewMode('login'); setError(''); }}
                className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${viewMode === 'login' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
            >
                Login
            </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-6">
        
        {viewMode === 'register' ? (
        // REGISTER FORM
        <>
            <div className="mb-6">
            <h2 className="text-xl font-bold text-white mb-1">Join the Rescue Team</h2>
            <p className="text-slate-400 text-sm">Your help can save lives during the flood.</p>
            </div>

            <form onSubmit={handleRegister} className="space-y-6">
            
            {/* Role Selection */}
            <div className="space-y-3">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">I want to provide</label>
                <div className="grid grid-cols-3 gap-3">
                <div 
                    onClick={() => setFormData({...formData, type: 'volunteer'})}
                    className={`cursor-pointer p-3 rounded-xl border flex flex-col items-center gap-2 transition-all ${formData.type === 'volunteer' ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' : 'bg-slate-900 border-slate-800 text-slate-500 hover:border-slate-700'}`}
                >
                    <Truck size={24} />
                    <span className="text-xs font-medium">Rescue</span>
                </div>
                <div 
                    onClick={() => setFormData({...formData, type: 'shelter'})}
                    className={`cursor-pointer p-3 rounded-xl border flex flex-col items-center gap-2 transition-all ${formData.type === 'shelter' ? 'bg-cyan-500/20 border-cyan-500 text-cyan-400' : 'bg-slate-900 border-slate-800 text-slate-500 hover:border-slate-700'}`}
                >
                    <Home size={24} />
                    <span className="text-xs font-medium">Shelter</span>
                </div>
                <div 
                    onClick={() => setFormData({...formData, type: 'medical'})}
                    className={`cursor-pointer p-3 rounded-xl border flex flex-col items-center gap-2 transition-all ${formData.type === 'medical' ? 'bg-red-500/20 border-red-500 text-red-400' : 'bg-slate-900 border-slate-800 text-slate-500 hover:border-slate-700'}`}
                >
                    <Heart size={24} />
                    <span className="text-xs font-medium">Medical</span>
                </div>
                </div>
            </div>

            {/* Inputs */}
            <div className="space-y-4">
                <div className="space-y-2">
                <label className="text-xs text-slate-400">Full Name</label>
                <div className="flex items-center gap-3 px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl focus-within:border-cyan-500/50 transition-colors">
                    <User size={18} className="text-slate-500" />
                    <input 
                    required
                    type="text" 
                    placeholder="Ali Khan" 
                    className="bg-transparent border-none outline-none text-white w-full placeholder-slate-600 text-sm"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    />
                </div>
                </div>

                <div className="space-y-2">
                <label className="text-xs text-slate-400">Phone Number</label>
                <div className="flex items-center gap-3 px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl focus-within:border-cyan-500/50 transition-colors">
                    <Phone size={18} className="text-slate-500" />
                    <input 
                    required
                    type="tel" 
                    placeholder="0300 1234567" 
                    className="bg-transparent border-none outline-none text-white w-full placeholder-slate-600 text-sm"
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                    />
                </div>
                </div>

                <div className="space-y-2">
                <label className="text-xs text-slate-400">Area / Location</label>
                <div className="flex items-center gap-3 px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl focus-within:border-cyan-500/50 transition-colors opacity-70">
                    <MapPin size={18} className="text-slate-500" />
                    <input 
                    disabled
                    type="text" 
                    placeholder="Fetching current location..." 
                    className="bg-transparent border-none outline-none text-white w-full placeholder-slate-600 text-sm cursor-not-allowed"
                    />
                </div>
                <p className="text-[10px] text-slate-500 pl-1">*Location is automatically detected</p>
                </div>
            </div>
            
            {error && <p className="text-red-400 text-xs text-center">{error}</p>}

            <button 
                type="submit"
                disabled={loading}
                className="w-full py-4 mt-8 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white rounded-xl font-bold shadow-lg shadow-emerald-900/20 transition-all active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center"
            >
                {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                "Register as Volunteer"
                )}
            </button>
            </form>
        </>
        ) : (
        // LOGIN FORM
        <div className="h-full flex flex-col justify-center pb-20">
             <div className="mb-8 text-center">
                <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-800">
                    <LogIn className="text-cyan-400" size={24} />
                </div>
                <h2 className="text-xl font-bold text-white mb-1">Welcome Back</h2>
                <p className="text-slate-400 text-sm">Log in to update your status</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
                <div className="space-y-2">
                    <label className="text-xs text-slate-400">Registered Phone Number</label>
                    <div className="flex items-center gap-3 px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl focus-within:border-cyan-500/50 transition-colors">
                        <Phone size={18} className="text-slate-500" />
                        <input 
                        required
                        type="tel" 
                        placeholder="0300 1234567" 
                        className="bg-transparent border-none outline-none text-white w-full placeholder-slate-600 text-sm"
                        value={loginPhone}
                        onChange={e => setLoginPhone(e.target.value)}
                        />
                    </div>
                </div>

                {error && <p className="text-red-400 text-sm text-center bg-red-500/10 py-2 rounded-lg border border-red-500/20">{error}</p>}

                <button 
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 mt-4 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 hover:border-slate-600 rounded-xl font-bold transition-all active:scale-95 disabled:opacity-70 flex justify-center items-center"
                >
                    {loading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                    "Login"
                    )}
                </button>
            </form>
        </div>
        )}

      </div>
    </div>
  );
};