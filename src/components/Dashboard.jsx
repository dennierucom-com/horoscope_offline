import React, { useState, useMemo } from 'react';
import HoroscopeCard from './HoroscopeCard';
import SadesatiTracker from './SadesatiTracker';
import { useAI } from '../hooks/useAI';
import { calculateMoonSign, CURRENT_SATURN_SIGN } from '../utils/astrology';

const Dashboard = () => {
  const { isReady, isGenerating, progress, result, generateHoroscope } = useAI();
  const [formData, setFormData] = useState({
    birthYear: '1995',
    birthMonth: '05',
    birthDay: '15',
    birthHour: '14'
  });

  const userMoonSign = useMemo(() => {
    return calculateMoonSign(formData.birthYear, formData.birthMonth, formData.birthDay);
  }, [formData.birthYear, formData.birthMonth, formData.birthDay]);

  const handleGenerate = () => {
    generateHoroscope(formData);
  };

  return (
    <main className="min-h-screen pb-24 px-4 pt-6 max-w-md mx-auto relative overflow-x-hidden">
      {/* Horoscope Card (Hero) */}
      <HoroscopeCard
        result={result}
        isGenerating={isGenerating}
        isReady={isReady}
        progress={progress}
      />

      {/* Sadesati Tracker Section */}
      <SadesatiTracker
        userMoonSign={userMoonSign}
        currentSaturnSign={CURRENT_SATURN_SIGN}
      />

      {/* Input Section - Bento Grid Style */}
      <section className="mb-6" id="input-controls">
        <div className="glass-card rounded-m3 p-5 border border-primary/5 shadow-md">
          <h3 className="text-lg font-semibold text-primary mb-4">Your Details</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold uppercase text-primary/60">Birth Year</label>
              <input
                type="number"
                value={formData.birthYear}
                onChange={(e) => setFormData({...formData, birthYear: e.target.value})}
                className="bg-primary/5 border-none rounded-lg p-2 text-sm focus:ring-2 focus:ring-accent/50 outline-none"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold uppercase text-primary/60">Month</label>
              <input
                type="number"
                value={formData.birthMonth}
                onChange={(e) => setFormData({...formData, birthMonth: e.target.value})}
                className="bg-primary/5 border-none rounded-lg p-2 text-sm focus:ring-2 focus:ring-accent/50 outline-none"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold uppercase text-primary/60">Day</label>
              <input
                type="number"
                value={formData.birthDay}
                onChange={(e) => setFormData({...formData, birthDay: e.target.value})}
                className="bg-primary/5 border-none rounded-lg p-2 text-sm focus:ring-2 focus:ring-accent/50 outline-none"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold uppercase text-primary/60">Hour</label>
              <input
                type="number"
                value={formData.birthHour}
                onChange={(e) => setFormData({...formData, birthHour: e.target.value})}
                className="bg-primary/5 border-none rounded-lg p-2 text-sm focus:ring-2 focus:ring-accent/50 outline-none"
              />
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={!isReady || isGenerating}
            className={`mt-6 w-full py-3 rounded-full font-bold text-sm transition-all flex items-center justify-center gap-2
              ${(!isReady || isGenerating)
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                : 'bg-primary text-white shadow-lg active:scale-95 hover:bg-midnight-800'
              }`}
          >
            <span className="material-symbols-outlined text-sm">psychology</span>
            {isGenerating ? 'Synthesizing...' : 'Generate Horoscope'}
          </button>
        </div>
      </section>

      {/* Static Attributes (from Design Reference) */}
      <section className="mb-8" id="attributes">
        <h3 className="text-sm font-semibold text-primary/60 mb-3 px-1 uppercase tracking-wider">Today's Resonance</h3>
        <div className="flex flex-wrap gap-2">
          <div className="flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent/20 rounded-full text-accent">
            <span className="material-symbols-outlined text-[18px] font-bold">filter_7</span>
            <span className="text-sm font-bold">Lucky: 42</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent/20 rounded-full text-accent">
            <span className="material-symbols-outlined text-[18px] font-bold">pets</span>
            <span className="text-sm font-bold">Spirit: Owl</span>
          </div>
        </div>
      </section>

      {/* Bottom Nav Placeholder */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-primary/10 h-16 z-50">
        <div className="max-w-md mx-auto flex justify-around items-center h-full">
          <button className="flex flex-col items-center text-primary">
            <div className="bg-primary/10 px-5 py-1 rounded-full mb-1">
              <span className="material-symbols-outlined">home</span>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-tighter">Home</span>
          </button>
          <button className="flex flex-col items-center text-primary/50">
            <span className="material-symbols-outlined mb-1">auto_graph</span>
            <span className="text-[10px] font-bold uppercase tracking-tighter">Chart</span>
          </button>
          <button className="flex flex-col items-center text-primary/50">
            <span className="material-symbols-outlined mb-1">settings</span>
            <span className="text-[10px] font-bold uppercase tracking-tighter">Settings</span>
          </button>
        </div>
      </nav>
    </main>
  );
};

export default Dashboard;
