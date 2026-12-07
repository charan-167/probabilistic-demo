import React from 'react';
import { FileText, Printer, Trophy } from 'lucide-react';
import type { DailySummaryPoint, DistributionFit, EnergySystemType, PerformanceMetrics, StatisticalSummary, SystemComparisonResult } from '../types';

interface ReportPageProps {
  dailySummaries: DailySummaryPoint[];
  stats: StatisticalSummary;
  perf: PerformanceMetrics;
  selectedSystem: EnergySystemType;
  comparison: SystemComparisonResult;
  normalFit?: DistributionFit;
  equipmentFailureProb?: number;
  weatherVariability?: number;
}

export const ReportPage: React.FC<ReportPageProps> = ({
  dailySummaries,
  stats,
  perf,
  selectedSystem,
  comparison,
}) => {
  const handlePrint = () => {
    window.print();
  };

  const winning = comparison.winningSystem;

  return (
    <div className="space-y-6">
      {/* Action Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex items-center justify-between print:hidden">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">
            <FileText className="w-4 h-4" />
            <span>Academic Capstone Report Generator</span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">Automated Statistical Performance Evaluation Report</h2>
          <p className="text-xs text-slate-400 mt-1">
            Formatted academic capstone report dynamically generated from simulation mathematical data.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handlePrint}
            className="flex items-center space-x-1.5 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-emerald-950/40 transition-colors"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Save PDF Report</span>
          </button>
        </div>
      </div>

      {/* Report Document Body */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl space-y-8 print:bg-white print:text-black print:p-0 print:border-none">
        {/* Document Header */}
        <div className="border-b border-slate-800 pb-6 print:border-slate-300">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 print:text-emerald-700">
                Academic Capstone Evaluation — Probabilistic Mathematics
              </span>
              <h1 className="text-2xl font-extrabold text-white mt-1 print:text-black">
                Statistical Performance Evaluation of Renewable Energy Systems
              </h1>
              <p className="text-xs text-slate-400 mt-1 print:text-slate-600">
                System Under Test: <strong className="capitalize text-slate-200 print:text-black">{selectedSystem} System</strong> | Total Evaluation Timeline: {dailySummaries.length} Days
              </p>
            </div>
            <div className="text-right text-xs text-slate-500 print:text-slate-600">
              <p className="font-mono">{new Date().toLocaleDateString()}</p>
              <p className="text-[10px]">Status: Verified Academic Prototype</p>
            </div>
          </div>
        </div>

        {/* 1. Executive Summary */}
        <section className="space-y-3">
          <h2 className="text-base font-bold text-white border-l-4 border-emerald-500 pl-3 print:text-black print:border-emerald-700">
            1. Executive Summary
          </h2>
          <p className="text-xs text-slate-300 leading-relaxed print:text-slate-800">
            This study applies probabilistic and statistical methodology to evaluate the operational performance, variability, and reliability of renewable energy systems. Over a {dailySummaries.length}-day evaluation timeline ({dailySummaries.length * 24} hourly observations), the target <strong>{selectedSystem}</strong> installation generated a total energy yield of <strong>{perf.totalEnergyGeneratedKWh.toLocaleString(undefined, { maximumFractionDigits: 0 })} kWh</strong>, achieving an average daily production of <strong>{stats.mean.toFixed(2)} kWh/day</strong> with a standard deviation of <strong>±{stats.sampleStdDev.toFixed(2)} kWh</strong> (Coefficient of Variation = {stats.coeffOfVariation.toFixed(1)}%).
          </p>
        </section>

        {/* 2. Statistical & Probabilistic Summary Table */}
        <section className="space-y-3">
          <h2 className="text-base font-bold text-white border-l-4 border-sky-500 pl-3 print:text-black print:border-sky-700">
            2. Statistical Summary Matrix
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 print:border-slate-300 print:bg-slate-50">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">Mean (μ)</span>
              <span className="text-base font-bold text-white print:text-black">{stats.mean.toFixed(2)} kWh</span>
            </div>
            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 print:border-slate-300 print:bg-slate-50">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">Median (P50)</span>
              <span className="text-base font-bold text-white print:text-black">{stats.median.toFixed(2)} kWh</span>
            </div>
            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 print:border-slate-300 print:bg-slate-50">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">Std Deviation (s)</span>
              <span className="text-base font-bold text-white print:text-black">±{stats.sampleStdDev.toFixed(2)} kWh</span>
            </div>
            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 print:border-slate-300 print:bg-slate-50">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">Coeff. of Variation</span>
              <span className="text-base font-bold text-emerald-400 print:text-emerald-700">{stats.coeffOfVariation.toFixed(1)}%</span>
            </div>
          </div>
        </section>

        {/* 3. Performance & Reliability Indicators */}
        <section className="space-y-3">
          <h2 className="text-base font-bold text-white border-l-4 border-amber-500 pl-3 print:text-black print:border-amber-700">
            3. Engineering Performance Indicators
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 print:border-slate-300 print:bg-slate-50">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">Capacity Factor</span>
              <span className="text-base font-bold text-white print:text-black">{perf.capacityFactor.toFixed(1)}%</span>
            </div>
            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 print:border-slate-300 print:bg-slate-50">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">Performance Ratio</span>
              <span className="text-base font-bold text-white print:text-black">{perf.performanceRatio.toFixed(1)}%</span>
            </div>
            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 print:border-slate-300 print:bg-slate-50">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">System Availability</span>
              <span className="text-base font-bold text-white print:text-black">{perf.availability.toFixed(1)}%</span>
            </div>
            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 print:border-slate-300 print:bg-slate-50">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">Reliability Score R(t)</span>
              <span className="text-base font-bold text-emerald-400 print:text-emerald-700">{perf.reliability.toFixed(1)}%</span>
            </div>
          </div>
        </section>

        {/* 4. Multi-System Comparison & Final Recommendation */}
        <section className="space-y-3 border-t border-slate-800 pt-6 print:border-slate-300">
          <h2 className="text-base font-bold text-white border-l-4 border-indigo-500 pl-3 print:text-black print:border-indigo-700">
            4. Comparative System Analysis &amp; Final Recommendation
          </h2>
          <div className="bg-slate-950 p-4 rounded-xl border border-emerald-500/30 text-xs space-y-2 print:border-slate-300 print:bg-slate-50">
            <h3 className="font-bold text-emerald-400 print:text-emerald-800 flex items-center gap-1.5">
              <Trophy className="w-4 h-4" /> Multi-Criteria Recommendation Engine Conclusion
            </h3>
            <p className="text-slate-300 leading-relaxed print:text-slate-800">
              Based on empirical mathematical evaluation, the <strong>{winning.bestOverall.toUpperCase()} SYSTEM</strong> emerges as the optimal architecture with a composite score of <strong>{comparison.scores[winning.bestOverall]}/100</strong>. It demonstrates lower output variability (CV = {comparison[winning.bestOverall].coeffOfVariation.toFixed(1)}%) and higher 24-hour reliability (R(t) = {comparison[winning.bestOverall].reliability.toFixed(1)}%) compared to individual standalone renewable power configurations.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};
