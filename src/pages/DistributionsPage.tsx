import React, { useState } from 'react';
import { BarChart3, HelpCircle, Calculator } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar } from 'recharts';
import type { DistributionFit } from '../types';
import { KaTeXFormula } from '../components/KaTeXFormula';

interface DistributionsPageProps {
  distributions: Record<string, DistributionFit>;
  onOpenMathModal: (key: string, val?: string | number) => void;
}

export const DistributionsPage: React.FC<DistributionsPageProps> = ({
  distributions,
  onOpenMathModal,
}) => {
  const [activeTab, setActiveTab] = useState<'normal' | 'weibull' | 'binomial' | 'poisson'>('normal');

  const currentDist = distributions[activeTab] || distributions.normal;

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
            <BarChart3 className="w-4 h-4" />
            <span>Module 2 — Theoretical Probability Fitting</span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">Probability Distributions Analysis</h2>
          <p className="text-xs text-slate-400 mt-1">
            Fit Normal, Weibull, Binomial, and Poisson probability density curves to renewable energy yield &amp; failure data.
          </p>
        </div>
      </div>

      {/* Distribution Selector Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-3">
        {[
          { id: 'normal', name: 'Normal Distribution', badge: 'Continuous Yield' },
          { id: 'weibull', name: 'Weibull Distribution', badge: 'Wind & Irradiance' },
          { id: 'binomial', name: 'Binomial Distribution', badge: 'Operating Days' },
          { id: 'poisson', name: 'Poisson Distribution', badge: 'Failure Events' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 border ${
              activeTab === tab.id
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-lg shadow-emerald-950/30'
                : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200'
            }`}
          >
            <span>{tab.name}</span>
            <span className="text-[10px] bg-slate-950 px-2 py-0.5 rounded-md border border-slate-800 text-slate-400">
              {tab.badge}
            </span>
          </button>
        ))}
      </div>

      {/* Main Active Distribution Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Interactive Recharts Graph */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-white">{currentDist.name}</h3>
              <p className="text-xs text-slate-400">Probability Density Function (PDF) Curve</p>
            </div>
            <button
              onClick={() => onOpenMathModal(activeTab === 'weibull' ? 'weibullDist' : 'normalDist')}
              className="text-xs text-slate-400 hover:text-emerald-400 flex items-center gap-1"
            >
              <HelpCircle className="w-4 h-4" /> Math Details
            </button>
          </div>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              {activeTab === 'binomial' || activeTab === 'poisson' ? (
                <BarChart data={currentDist.points}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                  <XAxis dataKey="x" stroke="#94a3b8" fontSize={11} />
                  <YAxis stroke="#94a3b8" fontSize={11} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem' }}
                  />
                  <Bar dataKey="theoreticalPdf" name="P(X = k)" fill="#10b981" radius={[4, 4, 0, 0]} />
                </BarChart>
              ) : (
                <AreaChart data={currentDist.points}>
                  <defs>
                    <linearGradient id="distGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                  <XAxis dataKey="x" stroke="#94a3b8" fontSize={11} />
                  <YAxis stroke="#94a3b8" fontSize={11} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem' }}
                  />
                  <Area type="monotone" dataKey="theoreticalPdf" name="Theoretical PDF" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#distGrad)" />
                </AreaChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Col: Mathematical Formula & Parameter Breakdown */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Calculator className="w-4 h-4 text-emerald-400" /> Mathematical Specification
          </h3>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center overflow-x-auto">
            <KaTeXFormula formula={currentDist.formula} displayMode={true} />
          </div>

          <div>
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Fitted Parameters</h4>
            <div className="space-y-2">
              {Object.entries(currentDist.params).map(([key, val]) => (
                <div key={key} className="flex justify-between items-center bg-slate-950 px-3 py-2 rounded-lg border border-slate-800 text-xs">
                  <span className="text-slate-400 font-mono">{key}:</span>
                  <span className="font-bold text-emerald-400">{typeof val === 'number' ? val.toFixed(4) : val}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-800 pt-3">
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Academic Interpretation</h4>
            <p className="text-xs text-slate-300 leading-relaxed bg-emerald-950/20 p-3 rounded-xl border border-emerald-900/40">
              {currentDist.interpretation}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
