import React, { useState } from 'react';
import { TrendingUp, Calendar } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import type { DailySummaryPoint } from '../types';
import { generateEnergyForecast } from '../math/forecastingEngine';

interface ForecastingPageProps {
  dailySummaries: DailySummaryPoint[];
}

export const ForecastingPage: React.FC<ForecastingPageProps> = ({ dailySummaries }) => {
  const [horizon, setHorizon] = useState<7 | 14 | 30>(14);

  const forecastPoints = generateEnergyForecast(dailySummaries, horizon);

  const chartData = forecastPoints.map(p => ({
    name: p.dateStr,
    Actual: p.actualKWh,
    Forecast: p.predictedKWh,
    LowerCI95: p.lowerCI95,
    UpperCI95: p.upperCI95,
  }));

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-sky-400 uppercase tracking-wider mb-1">
            <TrendingUp className="w-4 h-4" />
            <span>Module 4 — Energy Yield Forecasting</span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">Time-Series Generation Forecast</h2>
          <p className="text-xs text-slate-400 mt-1">
            Predict future generation yield using Holt-Winters exponential trend decomposition and 95% confidence intervals.
          </p>
        </div>
      </div>

      {/* Horizon Selector */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex items-center justify-between">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <Calendar className="w-4 h-4 text-emerald-400" /> Forecast Horizon Selection
        </h3>
        <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800">
          {[7, 14, 30].map(h => (
            <button
              key={h}
              onClick={() => setHorizon(h as any)}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                horizon === h
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {h}-Day Forecast
            </button>
          ))}
        </div>
      </div>

      {/* Forecast Chart with 95% CI Area */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white">Generation Forecast &amp; 95% Confidence Band</h3>
          <span className="text-xs text-emerald-400 font-mono font-semibold">Horizon: +{horizon} Days</span>
        </div>

        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="ciGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0284c7" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#0284c7" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
              <YAxis stroke="#94a3b8" fontSize={11} />
              <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem' }} />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              <Area type="monotone" dataKey="UpperCI95" stroke="none" fill="url(#ciGrad)" name="Upper 95% CI" />
              <Area type="monotone" dataKey="LowerCI95" stroke="none" fill="#0f172a" name="Lower 95% CI" />
              <Area type="monotone" dataKey="Forecast" stroke="#10b981" strokeWidth={2.5} fill="none" name="Forecast Yield (kWh)" />
              <Area type="monotone" dataKey="Actual" stroke="#f59e0b" strokeWidth={2} fill="none" name="Historical Actual" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
