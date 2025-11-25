import React from 'react';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen w-full bg-slate-950 text-white flex flex-col relative overflow-hidden">
      {/* Background gradient effects */}
      <div className="absolute top-[-20%] left-[-20%] w-[500px] h-[500px] bg-cyan-900/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] bg-blue-900/10 rounded-full blur-[80px] pointer-events-none" />
      
      <div className="flex-1 flex flex-col z-10 max-w-md mx-auto w-full bg-slate-950/90 backdrop-blur-sm border-x border-slate-900 shadow-2xl min-h-screen">
        {children}
      </div>
    </div>
  );
};