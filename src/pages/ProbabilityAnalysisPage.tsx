import React, { useState } from 'react';
import { Percent, Sliders, HelpCircle, CheckCircle2, AlertTriangle, Zap } from 'lucide-react';
import type { StatisticalSummary } from '../types';
import { calculateThresholdProbability } from '../math/probEngine';

interface ProbabilityAnalysisPageProps {
  generationValues: number[];
  stats: StatisticalSummary;
  onOpenMathModal: (key: string, val?: string | number) => void;
}

export const ProbabilityAnalysisPage: React.FC<ProbabilityAnalysisPageProps> = ({
  generationValues,
  stats,
  onOpenMathModal,
}) => {
  const [customThreshold, setCustomThreshold] = useState<number>(Math.round(stats.mean));
  const [condition, setCondition] = useState<'greater' | 'less'>('greater');

  const customProb = calculateThresholdProbability(generationValues, customThreshold, condition);

  // Pre-calculated probabilities
  const probExceedsMean = calculateThresholdProbability(generationValues, stats.mean, 'greater');
  const probLowEnergy = calculateThresholdProbability(generationValues, stats.mean * 0.5, 'less');
  const probPeakEnergy = calculateThresholdProbability(generationValues, stats.p90, 'greater');

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
            <Percent className="w-4 h-4" />
            <span>Module 2 — Probability Evaluation</span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">Empirical Probability Analysis P(X &gt; threshold)</h2>
          <p className="text-xs text-slate-400 mt-1">
            Calculate exact empirical probabilities that energy generation satisfies custom operational thresholds.
          </p>
        </div>
      </div>

      {/* Interactive Custom Threshold Calculator */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/40 border border-emerald-500/30 rounded-2xl p-6 shadow-2xl space-y-5">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Sliders className="w-5 h-5 text-emerald-400" /> Custom Threshold Probability Calculator
          </h3>
          <button
            onClick={() => onOpenMathModal('probability', `P(X ${condition === 'greater' ? '>' : '<'} ${customThreshold}) = ${customProb.percentage.toFixed(2)}%`)}
            className="text-xs text-slate-400 hover:text-emerald-400 flex items-center gap-1"
          >
            <HelpCircle className="w-4 h-4" /> Formula Explanation
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Target Condition</label>
            <div className="grid grid-cols-2 gap-2 bg-slate-950 p-1 rounded-xl border border-slate-800">
              <button
                onClick={() => setCondition('greater')}
                className={`py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                  condition === 'greater'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                P(X &gt; Target)
              </button>
              <button
                onClick={() => setCondition('less')}
                className={`py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                  condition === 'less'
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                P(X &lt; Target)
              </button>
            </div>
          </div>

          <div className="md:col-span-2">
            <div className="flex justify-between items-center mb-1">
              <label className="text-xs font-semibold text-slate-300">Generation Threshold (kWh)</label>
              <span className="text-xs font-bold text-emerald-400">{customThreshold} kWh</span>
            </div>
            <input
              type="range"
              min={Math.floor(stats.min)}
              max={Math.ceil(stats.max)}
              value={customThreshold}
              onChange={e => setCustomThreshold(Number(e.target.value))}
              className="w-full accent-emerald-500"
            />
          </div>
        </div>

        {/* Calculated Result Display Card */}
        <div className="bg-slate-950/80 border border-emerald-500/40 rounded-xl p-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Calculated Probability:</span>
              <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded-md border border-emerald-900">
                P(X {condition === 'greater' ? '>' : '<'} {customThreshold} kWh)
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed pt-1">{customProb.explanation}</p>
          </div>

          <div className="text-center md:text-right px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-xl min-w-[140px]">
            <span className="text-3xl font-extrabold text-white">{customProb.percentage.toFixed(1)}%</span>
            <p className="text-[10px] text-emerald-400 font-semibold uppercase tracking-wider">Likelihood</p>
          </div>
        </div>
      </div>

      {/* Pre-Calculated Key Probabilities */}
      <div>
        <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
          <Zap className="w-4 h-4 text-emerald-400" /> Key Academic Probability Indicators
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Above Average Yield</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl font-extrabold text-white">{probExceedsMean.percentage.toFixed(1)}%</span>
              <span className="text-xs text-slate-400">P(X &gt; {stats.mean.toFixed(1)})</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Probability that energy output exceeds the baseline average output μ.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Low Generation Risk</span>
              <AlertTriangle className="w-4 h-4 text-rose-400" />
            </div>
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl font-extrabold text-white">{probLowEnergy.percentage.toFixed(1)}%</span>
              <span className="text-xs text-slate-400">P(X &lt; {(stats.mean * 0.5).toFixed(1)})</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Probability of severe energy deficit below 50% of nominal average generation.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Peak Yield Probability</span>
              <Zap className="w-4 h-4 text-amber-400" />
            </div>
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl font-extrabold text-white">{probPeakEnergy.percentage.toFixed(1)}%</span>
              <span className="text-xs text-slate-400">P(X &gt; {stats.p90.toFixed(1)})</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Probability of operating in the top 90th percentile peak output regime.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
