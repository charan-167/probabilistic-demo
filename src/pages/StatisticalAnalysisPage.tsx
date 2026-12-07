import React from 'react';
import { BarChart3, Calculator, Activity, ArrowRightLeft } from 'lucide-react';
import type { StatisticalSummary } from '../types';
import { StatCard } from '../components/StatCard';

interface StatisticalAnalysisPageProps {
  stats: StatisticalSummary;
  onOpenMathModal: (key: string, val?: string | number) => void;
}

export const StatisticalAnalysisPage: React.FC<StatisticalAnalysisPageProps> = ({
  stats,
  onOpenMathModal,
}) => {
  return (
    <div className="space-y-6">
      {/* Page Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-sky-400 uppercase tracking-wider mb-1">
            <BarChart3 className="w-4 h-4" />
            <span>Module 2 — Probabilistic Mathematics</span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">Central Tendency, Dispersion &amp; Percentiles</h2>
          <p className="text-xs text-slate-400 mt-1">
            Quantitative evaluation of energy yield distribution metrics computed dynamically from the simulated dataset.
          </p>
        </div>
      </div>

      {/* Central Tendency Section */}
      <div>
        <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
          <Calculator className="w-4 h-4 text-emerald-400" /> 1. Central Tendency Measures
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatCard
            title="Arithmetic Mean (μ)"
            value={stats.mean.toFixed(2)}
            unit="kWh"
            subtitle="Expected baseline generation"
            icon={<Calculator className="w-5 h-5" />}
            colorScheme="emerald"
            onInfoClick={() => onOpenMathModal('mean', `${stats.mean.toFixed(2)} kWh`)}
          />

          <StatCard
            title="Median (50th %ile)"
            value={stats.median.toFixed(2)}
            unit="kWh"
            subtitle="Middle value (outlier robust)"
            icon={<Activity className="w-5 h-5" />}
            colorScheme="sky"
            onInfoClick={() => onOpenMathModal('median', `${stats.median.toFixed(2)} kWh`)}
          />

          <StatCard
            title="Mode (Peak Frequency)"
            value={stats.mode.toFixed(2)}
            unit="kWh"
            subtitle="Most frequent yield interval"
            icon={<BarChart3 className="w-5 h-5" />}
            colorScheme="amber"
            onInfoClick={() => onOpenMathModal('mean', `${stats.mode.toFixed(2)} kWh`)}
          />
        </div>
      </div>

      {/* Dispersion Section */}
      <div>
        <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
          <ArrowRightLeft className="w-4 h-4 text-sky-400" /> 2. Dispersion &amp; Variability Metrics
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Sample Variance (s²)"
            value={stats.sampleVariance.toFixed(2)}
            unit="kWh²"
            subtitle="Mean squared deviation"
            icon={<Calculator className="w-5 h-5" />}
            colorScheme="indigo"
            onInfoClick={() => onOpenMathModal('variance', `${stats.sampleVariance.toFixed(2)} kWh²`)}
          />

          <StatCard
            title="Standard Deviation (s)"
            value={stats.sampleStdDev.toFixed(2)}
            unit="kWh"
            subtitle="Dispersion around mean"
            icon={<Activity className="w-5 h-5" />}
            colorScheme="rose"
            onInfoClick={() => onOpenMathModal('stdDev', `s = ${stats.sampleStdDev.toFixed(2)} kWh`)}
          />

          <StatCard
            title="Coeff. of Variation (CV)"
            value={stats.coeffOfVariation.toFixed(2)}
            unit="%"
            subtitle="Normalized relative volatility"
            icon={<BarChart3 className="w-5 h-5" />}
            colorScheme="amber"
            onInfoClick={() => onOpenMathModal('coeffOfVariation', `CV = ${stats.coeffOfVariation.toFixed(2)}%`)}
          />

          <StatCard
            title="Interquartile Range (IQR)"
            value={stats.iqr.toFixed(2)}
            unit="kWh"
            subtitle="P75 - P25 range"
            icon={<ArrowRightLeft className="w-5 h-5" />}
            colorScheme="emerald"
            onInfoClick={() => onOpenMathModal('median', `IQR = ${stats.iqr.toFixed(2)} kWh`)}
          />
        </div>
      </div>

      {/* Percentiles & Boxplot Visualization */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Box Plot Visualizer */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
          <h3 className="text-sm font-bold text-white mb-1">5-Number Summary Box Plot Representation</h3>
          <p className="text-xs text-slate-400 mb-6">Visual distribution from Minimum to Maximum</p>

          <div className="relative py-8 px-4 bg-slate-950 rounded-xl border border-slate-800">
            {/* Box plot whisker line */}
            <div className="absolute top-1/2 left-8 right-8 h-1 bg-slate-700 -translate-y-1/2" />

            {/* Box element P25 to P75 */}
            <div
              className="absolute top-1/2 h-12 bg-emerald-500/20 border-2 border-emerald-400 rounded-lg -translate-y-1/2 flex items-center justify-center shadow-lg shadow-emerald-950/40"
              style={{
                left: `${Math.max(10, Math.min(85, ((stats.p25 - stats.min) / (stats.range || 1)) * 80 + 10))}%`,
                right: `${Math.max(10, Math.min(85, 100 - (((stats.p75 - stats.min) / (stats.range || 1)) * 80 + 10)))}%`,
              }}
            >
              {/* Median vertical divider line */}
              <div className="h-full w-1 bg-amber-400 shadow-md" />
            </div>

            {/* Labels below */}
            <div className="flex justify-between text-[11px] font-bold text-slate-400 pt-10">
              <span className="text-rose-400">Min: {stats.min.toFixed(1)}</span>
              <span className="text-emerald-300">P25: {stats.p25.toFixed(1)}</span>
              <span className="text-amber-400">Median: {stats.median.toFixed(1)}</span>
              <span className="text-emerald-300">P75: {stats.p75.toFixed(1)}</span>
              <span className="text-sky-400">Max: {stats.max.toFixed(1)}</span>
            </div>
          </div>
        </div>

        {/* Detailed Percentiles Table */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
          <h3 className="text-sm font-bold text-white mb-3">Empirical Percentile Distribution Table</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-slate-950 text-slate-400 border-b border-slate-800">
                  <th className="py-2.5 px-3">Percentile Rank</th>
                  <th className="py-2.5 px-3">Yield Value (kWh)</th>
                  <th className="py-2.5 px-3">Interpretation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                <tr>
                  <td className="py-2 px-3 font-semibold text-rose-400">Minimum (0th %ile)</td>
                  <td className="py-2 px-3 font-bold">{stats.min.toFixed(2)}</td>
                  <td className="py-2 px-3 text-slate-400">Worst observed output level</td>
                </tr>
                <tr>
                  <td className="py-2 px-3 font-semibold text-emerald-400">25th Percentile (Q1)</td>
                  <td className="py-2 px-3 font-bold">{stats.p25.toFixed(2)}</td>
                  <td className="py-2 px-3 text-slate-400">25% of periods generated less than this</td>
                </tr>
                <tr className="bg-emerald-950/20">
                  <td className="py-2 px-3 font-semibold text-amber-400">50th Percentile (Q2 / Median)</td>
                  <td className="py-2 px-3 font-bold">{stats.p50.toFixed(2)}</td>
                  <td className="py-2 px-3 text-slate-400">Central median generation midpoint</td>
                </tr>
                <tr>
                  <td className="py-2 px-3 font-semibold text-emerald-400">75th Percentile (Q3)</td>
                  <td className="py-2 px-3 font-bold">{stats.p75.toFixed(2)}</td>
                  <td className="py-2 px-3 text-slate-400">75% of periods generated less than this</td>
                </tr>
                <tr>
                  <td className="py-2 px-3 font-semibold text-sky-400">90th Percentile (P90)</td>
                  <td className="py-2 px-3 font-bold">{stats.p90.toFixed(2)}</td>
                  <td className="py-2 px-3 text-slate-400">High yield threshold exceeded in 10% of cases</td>
                </tr>
                <tr>
                  <td className="py-2 px-3 font-semibold text-indigo-400">95th Percentile (P95)</td>
                  <td className="py-2 px-3 font-bold">{stats.p95.toFixed(2)}</td>
                  <td className="py-2 px-3 text-slate-400">Peak generation regime upper bound</td>
                </tr>
                <tr>
                  <td className="py-2 px-3 font-semibold text-sky-300">Maximum (100th %ile)</td>
                  <td className="py-2 px-3 font-bold">{stats.max.toFixed(2)}</td>
                  <td className="py-2 px-3 text-slate-400">Absolute peak record generation</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
