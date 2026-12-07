import React from 'react';
import { ShieldAlert, CheckCircle2, ShieldCheck } from 'lucide-react';
import type { PerformanceMetrics, StatisticalSummary } from '../types';
import { evaluateSystemRisk } from '../math/riskEngine';

interface RiskAnalysisPageProps {
  stats: StatisticalSummary;
  perf: PerformanceMetrics;
  equipmentFailureProb: number;
  weatherVariability: number;
}

export const RiskAnalysisPage: React.FC<RiskAnalysisPageProps> = ({
  stats,
  perf,
  equipmentFailureProb,
  weatherVariability,
}) => {
  const riskEval = evaluateSystemRisk(stats, perf, equipmentFailureProb, weatherVariability);

  const getRiskColor = (score: number) => {
    if (score >= 70) return 'text-rose-400 border-rose-500/40 bg-rose-950/40';
    if (score >= 45) return 'text-amber-400 border-amber-500/40 bg-amber-950/40';
    if (score >= 25) return 'text-sky-400 border-sky-500/40 bg-sky-950/40';
    return 'text-emerald-400 border-emerald-500/40 bg-emerald-950/40';
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-rose-400 uppercase tracking-wider mb-1">
            <ShieldAlert className="w-4 h-4" />
            <span>Module 4 — Risk &amp; Uncertainty Dashboard</span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">Probabilistic Risk &amp; Vulnerability Analysis</h2>
          <p className="text-xs text-slate-400 mt-1">
            Quantitative assessment of downside generation risk, weather volatility, and equipment failure likelihoods.
          </p>
        </div>
      </div>

      {/* Main Composite Risk Score Gauge Banner */}
      <div className={`border rounded-2xl p-6 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 ${getRiskColor(riskEval.compositeScore)}`}>
        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider opacity-80">Composite Risk Score (0 - 100)</span>
          <h3 className="text-3xl font-extrabold text-white">
            {riskEval.compositeScore} / 100 — <span className="font-extrabold">{riskEval.riskCategory}</span>
          </h3>
          <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
            Composite risk index derived from tail-risk deficit probabilities, coefficient of variation, and component outage rates.
          </p>
        </div>

        <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 text-center min-w-[180px]">
          <span className="text-[10px] text-slate-400 uppercase tracking-wider block mb-1">Risk Level</span>
          <span className={`text-xl font-black ${riskEval.compositeScore > 50 ? 'text-rose-400' : 'text-emerald-400'}`}>
            {riskEval.riskCategory}
          </span>
        </div>
      </div>

      {/* 5 Risk Factors Breakdown Grid */}
      <div>
        <h3 className="text-sm font-bold text-white mb-3">Individual Risk Vector Breakdown</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-2">
            <div className="flex justify-between items-center text-xs font-semibold text-slate-400">
              <span>Low Generation Yield Risk</span>
              <span className="font-bold text-white">{riskEval.lowGenerationRisk} / 100</span>
            </div>
            <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800">
              <div className="bg-rose-500 h-full" style={{ width: `${riskEval.lowGenerationRisk}%` }} />
            </div>
            <p className="text-[11px] text-slate-400">Based on CV and negative skewness</p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-2">
            <div className="flex justify-between items-center text-xs font-semibold text-slate-400">
              <span>Equipment Failure Risk</span>
              <span className="font-bold text-white">{riskEval.equipmentFailureRisk} / 100</span>
            </div>
            <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800">
              <div className="bg-amber-500 h-full" style={{ width: `${riskEval.equipmentFailureRisk}%` }} />
            </div>
            <p className="text-[11px] text-slate-400">Based on failure rate λ and reliability R(t)</p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-2">
            <div className="flex justify-between items-center text-xs font-semibold text-slate-400">
              <span>Weather Uncertainty Risk</span>
              <span className="font-bold text-white">{riskEval.weatherUncertaintyRisk} / 100</span>
            </div>
            <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800">
              <div className="bg-sky-500 h-full" style={{ width: `${riskEval.weatherUncertaintyRisk}%` }} />
            </div>
            <p className="text-[11px] text-slate-400">Cloud attenuation &amp; wind gust variability</p>
          </div>
        </div>
      </div>

      {/* Actionable Risk Mitigation Recommendations */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" /> Actionable Engineering Recommendations
        </h3>
        <div className="space-y-2">
          {riskEval.recommendations.map((rec, idx) => (
            <div key={idx} className="flex items-start space-x-3 bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>{rec}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
