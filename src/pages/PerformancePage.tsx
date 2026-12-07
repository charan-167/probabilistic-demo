import React from 'react';
import { Gauge, Award, Activity, ShieldCheck, CheckCircle2 } from 'lucide-react';
import type { PerformanceMetrics, StatisticalSummary } from '../types';
import { StatCard } from '../components/StatCard';
import { KaTeXFormula } from '../components/KaTeXFormula';

interface PerformancePageProps {
  perf: PerformanceMetrics;
  stats: StatisticalSummary;
  onOpenMathModal: (key: string, val?: string | number) => void;
}

export const PerformancePage: React.FC<PerformancePageProps> = ({
  perf,
  stats,
  onOpenMathModal,
}) => {
  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">
            <Gauge className="w-4 h-4" />
            <span>Module 3 — Performance Indicators</span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">System Performance &amp; Operational Evaluation</h2>
          <p className="text-xs text-slate-400 mt-1">
            Key engineering &amp; mathematical indicators: Capacity Factor, Efficiency, Performance Ratio, Availability, and Reliability.
          </p>
        </div>
      </div>

      {/* 5 Primary Performance Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard
          title="Capacity Factor (CF)"
          value={perf.capacityFactor.toFixed(1)}
          unit="%"
          subtitle="Actual yield / Max potential yield"
          icon={<Gauge className="w-5 h-5" />}
          colorScheme="emerald"
          trend={{ value: perf.capacityFactor > 30 ? 'High' : 'Moderate', direction: 'up' }}
          onInfoClick={() => onOpenMathModal('capacityFactor', `${perf.capacityFactor.toFixed(2)}%`)}
        />

        <StatCard
          title="Performance Ratio (PR)"
          value={perf.performanceRatio.toFixed(1)}
          unit="%"
          subtitle="Actual yield vs Clean baseline yield"
          icon={<Award className="w-5 h-5" />}
          colorScheme="sky"
          trend={{ value: 'Optimal', direction: 'up' }}
          onInfoClick={() => onOpenMathModal('capacityFactor', `PR = ${perf.performanceRatio.toFixed(1)}%`)}
        />

        <StatCard
          title="System Availability"
          value={perf.availability.toFixed(1)}
          unit="%"
          subtitle="Operational hours / Total hours"
          icon={<ShieldCheck className="w-5 h-5" />}
          colorScheme="amber"
          trend={{ value: 'Active', direction: 'up' }}
          onInfoClick={() => onOpenMathModal('confidenceInterval', `Availability = ${perf.availability.toFixed(1)}%`)}
        />

        <StatCard
          title="System Reliability R(t)"
          value={perf.reliability.toFixed(1)}
          unit="%"
          subtitle="Probability of 24h failure-free operation"
          icon={<CheckCircle2 className="w-5 h-5" />}
          colorScheme="indigo"
          trend={{ value: perf.reliability > 90 ? 'Robust' : 'Needs Repair', direction: 'up' }}
          onInfoClick={() => onOpenMathModal('confidenceInterval', `Reliability = ${perf.reliability.toFixed(1)}%`)}
        />

        <StatCard
          title="Stability Rating"
          value={perf.stabilityClassification}
          subtitle={`Coefficient of Variation: ${stats.coeffOfVariation.toFixed(1)}%`}
          icon={<Activity className="w-5 h-5" />}
          colorScheme={stats.coeffOfVariation > 40 ? 'rose' : 'emerald'}
          onInfoClick={() => onOpenMathModal('coeffOfVariation', `CV = ${stats.coeffOfVariation.toFixed(2)}%`)}
        />
      </div>

      {/* Engineering Formula Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Gauge className="w-4 h-4 text-emerald-400" /> Capacity Factor Calculation Formula
          </h3>
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center">
            <KaTeXFormula
              formula="\text{Capacity Factor} = \left( \frac{E_{\text{actual}}}{P_{\text{capacity}} \times \text{Hours}} \right) \times 100\%"
              displayMode={true}
            />
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            The capacity factor measures how productively the plant operates compared to continuous output at nameplate capacity.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-sky-400" /> Operational Reliability Formula
          </h3>
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center">
            <KaTeXFormula formula="R(t) = e^{-\lambda t}, \quad \lambda = \frac{\text{Failures}}{\text{Total Operational Hours}}" displayMode={true} />
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Models component degradation and outage risk exponentially based on observed failure rate λ over time horizon t.
          </p>
        </div>
      </div>
    </div>
  );
};
