import React from 'react';

const HoroscopeCard = ({ result, isGenerating, isReady, progress }) => {
  return (
    <section className="mb-6" id="daily-message">
      <div className="glass-card star-cluster-bg rounded-m3 p-6 shadow-xl relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-accent opacity-30 blur-3xl rounded-full"></div>

        <h2 className="text-sm font-medium tracking-widest uppercase mb-1 text-primary">Celestial Guidance</h2>
        <h1 className="text-2xl font-bold text-primary mb-3">Message from the Stars</h1>

        {(!isReady || isGenerating) ? (
          <div className="flex flex-col gap-4 py-4">
            <div className="flex justify-between items-center text-xs font-medium text-primary/70">
              <span>{isGenerating ? 'Consulting the cosmos...' : 'Aligning the stars...'}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            {/* Material 3 Linear Progress Indicator */}
            <div className="h-1 w-full bg-primary/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-accent transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        ) : (
          <p className="text-slate-700 leading-relaxed font-medium transition-opacity duration-500">
            {result || "Your cosmic alignment is being calculated. Enter your details to reveal your path."}
          </p>
        )}

        <div className="mt-4 flex items-center text-xs text-primary/70">
          <span className="material-symbols-outlined text-[14px] mr-1">auto_awesome</span>
          AI Powered Insights
        </div>
      </div>
    </section>
  );
};

export default HoroscopeCard;
