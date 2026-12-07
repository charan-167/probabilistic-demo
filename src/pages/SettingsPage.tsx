import React from 'react';
import { Settings, RefreshCw, Layers } from 'lucide-react';

interface SettingsPageProps {
  unit: 'kWh' | 'MWh';
  onUnitChange: (u: 'kWh' | 'MWh') => void;
  confidenceLevel: number;
  onConfidenceLevelChange: (c: number) => void;
  onResetData: () => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({
  unit,
  onUnitChange,
  confidenceLevel,
  onConfidenceLevelChange,
  onResetData,
}) => {
  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-sky-400 uppercase tracking-wider mb-1">
            <Settings className="w-4 h-4" />
            <span>Platform Configuration</span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">Application &amp; Calculation Settings</h2>
          <p className="text-xs text-slate-400 mt-1">
            Configure units, default statistical confidence intervals, and dataset memory parameters.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Units & Confidence Settings */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-5">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Layers className="w-4 h-4 text-emerald-400" /> Unit &amp; Calculation Defaults
          </h3>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-2">Display Energy Unit</label>
            <div className="grid grid-cols-2 gap-2 bg-slate-950 p-1 rounded-xl border border-slate-800">
              <button
                onClick={() => onUnitChange('kWh')}
                className={`py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                  unit === 'kWh'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Kilowatt-hours (kWh)
              </button>
              <button
                onClick={() => onUnitChange('MWh')}
                className={`py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                  unit === 'MWh'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Megawatt-hours (MWh)
              </button>
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-2">Statistical Confidence Interval (1-α)</label>
            <div className="grid grid-cols-3 gap-2 bg-slate-950 p-1 rounded-xl border border-slate-800">
              {[90, 95, 99].map(level => (
                <button
                  key={level}
                  onClick={() => onConfidenceLevelChange(level)}
                  className={`py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                    confidenceLevel === level
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {level}% CI (Z={level === 90 ? '1.645' : level === 95 ? '1.96' : '2.576'})
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Reset & Memory Management */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-5">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-rose-400" /> Data Memory Management
          </h3>

          <p className="text-xs text-slate-400 leading-relaxed">
            Resetting the simulation will wipe the currently cached observations and generate a brand-new 30-day default hybrid dataset.
          </p>

          <button
            onClick={onResetData}
            className="w-full py-3 bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 font-bold text-xs rounded-xl border border-rose-500/40 flex items-center justify-center space-x-2 transition-all"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Reset Simulation &amp; Clear Cached Data</span>
          </button>
        </div>
      </div>
    </div>
  );
};
