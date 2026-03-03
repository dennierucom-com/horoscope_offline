import React from 'react';
import { getSadesatiStatus } from '../utils/astrology';
import remediesData from '../data/sadesati_remedies.json';

const SadesatiTracker = ({ userMoonSign, currentSaturnSign }) => {
  const status = getSadesatiStatus(userMoonSign, currentSaturnSign);
  const data = remediesData[status];
  const isActive = status !== 'Inactive';

  // Progress mapping for the 7.5 year cycle
  // Phase 1 (0-2.5), Phase 2 (2.5-5), Phase 3 (5-7.5)
  let progress = 0;
  let yearsText = "0 / 7.5 Years";

  if (status === 'Phase 1: Rising') {
    progress = 33;
    yearsText = "1.5 / 7.5 Years";
  } else if (status === 'Phase 2: Peak') {
    progress = 66;
    yearsText = "4.5 / 7.5 Years";
  } else if (status === 'Phase 3: Setting') {
    progress = 100;
    yearsText = "7.5 / 7.5 Years";
  }

  return (
    <section className="mb-6" id="sadesati-tracker">
      <div className={`bg-midnight-900 rounded-m3 p-5 border transition-colors duration-500 ${isActive ? 'border-amber-400/50 shadow-amber-900/20' : 'border-blue-400/20'} shadow-lg`}>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-white uppercase tracking-tight">Sadesati Tracker</h3>
          <span className={`material-symbols-outlined ${isActive ? 'text-amber-400' : 'text-blue-400'}`}>
            {isActive ? 'hourglass_top' : 'hourglass_empty'}
          </span>
        </div>

        {/* Progress Indicator */}
        <div className="mb-6">
          <div className="flex justify-between items-end mb-2">
            <span className="text-xs text-midnight-200 font-medium uppercase">Sadesati Cycle</span>
            <span className={`text-xs font-bold ${isActive ? 'text-amber-400' : 'text-blue-400'}`}>{yearsText}</span>
          </div>
          <div className="w-full bg-midnight-800 h-2 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-1000 ease-out ${isActive ? 'bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.5)]' : 'bg-blue-400/20'}`}
              style={{ width: isActive ? `${progress}%` : '0%' }}
            ></div>
          </div>
        </div>

        {/* Introspection Card */}
        <div className={`rounded-xl p-4 shadow-inner transition-colors duration-500 ${isActive ? 'bg-midnight-800/40 border border-white/5' : 'bg-blue-500/10 border border-blue-400/10'}`}>
          <div className="flex items-center gap-2 mb-3">
            <span className="material-symbols-outlined text-sm" style={{ color: data.color }}>
              {data.icon}
            </span>
            <h4 className="text-sm font-bold text-white uppercase tracking-wide">
              {isActive ? `Current Phase: ${status.split(': ')[1]}` : 'Status: Calm Period'}
            </h4>
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-[18px]" style={{ color: data.color }}>
                info
              </span>
              <div>
                <p className="text-xs font-semibold text-white mb-1 uppercase tracking-tight">{data.vibe}</p>
                <p className="text-[11px] text-midnight-200 leading-relaxed">
                  {data.theme}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-2 border-t border-white/5">
              <span className="material-symbols-outlined text-[18px]" style={{ color: data.color }}>
                auto_awesome
              </span>
              <div>
                <p className="text-xs font-semibold text-white mb-1 uppercase tracking-tight">Karmic Lesson</p>
                <p className="text-[11px] text-midnight-200 leading-relaxed italic">
                  "{data.lesson}"
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SadesatiTracker;
