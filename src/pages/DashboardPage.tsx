import React from 'react';
import {
  Zap,
  Activity,
  Award,
  AlertTriangle,
  TrendingUp,
  Percent,
  Gauge,
  Layers,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  LineChart,
  Line,
} from 'recharts';
import type { DailySummaryPoint, DistributionFit, EnergySystemType, PerformanceMetrics, StatisticalSummary } from '../types';
import { StatCard } from '../components/StatCard';

interface DashboardPageProps {
  dailySummaries: DailySummaryPoint[];
  stats: StatisticalSummary;
  perf: PerformanceMetrics;
  selectedSystem: EnergySystemType;
  normalFit: DistributionFit;
  onOpenMathModal: (key: string, val?: string | number) => void;
  onNavigate: (page: any) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  dailySummaries,
  stats,
  perf,
  normalFit,
  onOpenMathModal,
  onNavigate,
}) => {
  const trendData = dailySummaries.map(d => ({
    name: `Day ${d.day}`,
    Solar: d.solarKWh,
    Wind: d.windKWh,
    Total: d.totalKWh,
    Efficiency: d.efficiency,
    CapacityFactor: d.capacityFactor,
  }));

  const probPdfData = normalFit.points.map(p => ({
    Generation: Number(p.x.toFixed(1)),
    Density: Number((p.theoreticalPdf * 100).toFixed(3)),
  }));

  const reliabilityData = Array.from({ length: 30 }, (_, i) => {
    const day = i + 1;
    const failureRate = (100 - perf.reliability) / 1000;
    const R = Math.exp(-failureRate * day * 24) * 100;
    return { day: `Day ${day}`, Reliability: Number(R.toFixed(1)) };
  });

  return (
    <div className="space-[#0f172a] space-y-6">
      {/* 8 Primary Dashboard KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Energy Output"
          value={perf.totalEnergyGeneratedKWh.toLocaleString(undefined, { maximumFractionDigits: 0 })}
          unit="kWh"
          subtitle={`${dailySummaries.length} days total generation`}
          icon={<Zap className="w-5 h-5" />}
          colorScheme="emerald"
          trend={{ value: '+12.4%', direction: 'up' }}
          onInfoClick={() => onOpenMathModal('mean', `${stats.mean.toFixed(2)} kWh/day avg`)}
        />

        <StatCard
          title="Avg Daily Generation"
          value={stats.mean.toFixed(1)}
          unit="kWh/day"
          subtitle={`Std Dev: ±${stats.stdDev.toFixed(1)} kWh`}
          icon={<Activity className="w-5 h-5" />}
          colorScheme="sky"
          trend={{ value: 'μ expected', direction: 'neutral' }}
          onInfoClick={() => onOpenMathModal('mean', `${stats.mean.toFixed(2)} kWh`)}
        />

        <StatCard
          title="Peak Generation"
          value={perf.peakGenerationKW.toFixed(1)}
          unit="kW"
          subtitle={`Max 1-hr generation level`}
          icon={<TrendingUp className="w-5 h-5" />}
          colorScheme="amber"
          trend={{ value: 'Peak', direction: 'up' }}
          onInfoClick={() => onOpenMathModal('stdDev', `Range: 0 - ${perf.peakGenerationKW.toFixed(1)} kW`)}
        />

        <StatCard
          title="System Efficiency"
          value={perf.systemEfficiency.toFixed(1)}
          unit="%"
          subtitle={`Conversion efficiency rate`}
          icon={<Percent className="w-5 h-5" />}
          colorScheme="indigo"
          trend={{ value: 'Nominal', direction: 'neutral' }}
          onInfoClick={() => onOpenMathModal('capacityFactor', `${perf.systemEfficiency}%`)}
        />

        <StatCard
          title="Capacity Factor (CF)"
          value={perf.capacityFactor.toFixed(1)}
          unit="%"
          subtitle={`Plant utilization factor`}
          icon={<Gauge className="w-5 h-5" />}
          colorScheme="emerald"
          trend={{ value: perf.capacityFactor > 30 ? 'High' : 'Moderate', direction: 'up' }}
          onInfoClick={() => onOpenMathModal('capacityFactor', `${perf.capacityFactor.toFixed(2)}%`)}
        />

        <StatCard
          title="Reliability Score"
          value={perf.reliability.toFixed(1)}
          unit="%"
          subtitle={`Operational uptime index`}
          icon={<Award className="w-5 h-5" />}
          colorScheme="sky"
          trend={{ value: perf.reliability > 90 ? 'Robust' : 'At Risk', direction: 'up' }}
          onInfoClick={() => onOpenMathModal('confidenceInterval', `${perf.reliability.toFixed(1)}%`)}
        />

        <StatCard
          title="Energy Variability Index"
          value={stats.coeffOfVariation.toFixed(1)}
          unit="%"
          subtitle={`CV Stability: ${perf.stabilityClassification}`}
          icon={<AlertTriangle className="w-5 h-5" />}
          colorScheme={stats.coeffOfVariation > 40 ? 'rose' : 'amber'}
          trend={{ value: perf.stabilityClassification, direction: stats.coeffOfVariation > 40 ? 'down' : 'up' }}
          onInfoClick={() => onOpenMathModal('coeffOfVariation', `CV = ${stats.coeffOfVariation.toFixed(2)}%`)}
        />

        <StatCard
          title="Estimated Energy Loss"
          value={perf.estimatedEnergyLossKWh.toFixed(0)}
          unit="kWh"
          subtitle={`Thermal & failure outages`}
          icon={<Layers className="w-5 h-5" />}
          colorScheme="rose"
          trend={{ value: 'Loss', direction: 'down' }}
          onInfoClick={() => onOpenMathModal('variance', `${perf.estimatedEnergyLossKWh.toFixed(0)} kWh`)}
        />
      </div>

      {/* Primary Dashboard Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Energy Generation Trend */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Zap className="w-4 h-4 text-emerald-400" /> Daily Energy Generation Trend (kWh)
              </h3>
              <p className="text-xs text-slate-400">Total daily yield across simulation timeline</p>
            </div>
            <button
              onClick={() => onNavigate('statistics')}
              className="text-xs text-emerald-400 hover:underline font-semibold"
            >
              Full Stats →
            </button>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="totalGenGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem' }}
                />
                <Area type="monotone" dataKey="Total" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#totalGenGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Solar vs Wind Contribution Stacked Bar */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-sky-400" /> Solar vs Wind Generation Breakdown
              </h3>
              <p className="text-xs text-slate-400">Complementary daily contribution comparison</p>
            </div>
            <button
              onClick={() => onNavigate('comparison')}
              className="text-xs text-sky-400 hover:underline font-semibold"
            >
              Compare Systems →
            </button>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem' }}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Bar dataKey="Solar" stackId="a" fill="#f59e0b" radius={[0, 0, 4, 4]} />
                <Bar dataKey="Wind" stackId="a" fill="#0284c7" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Probability Distribution Curve */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Activity className="w-4 h-4 text-amber-400" /> Generation Probability Density PDF
              </h3>
              <p className="text-xs text-slate-400">Gaussian density curve f(x) fitted to output</p>
            </div>
            <button
              onClick={() => onNavigate('distributions')}
              className="text-xs text-amber-400 hover:underline font-semibold"
            >
              Distributions →
            </button>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={probPdfData}>
                <defs>
                  <linearGradient id="probPdfGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                <XAxis dataKey="Generation" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem' }}
                />
                <Area type="monotone" dataKey="Density" stroke="#f59e0b" strokeWidth={2} fillOpacity={1} fill="url(#probPdfGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 4: Reliability & Availability Decay */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Award className="w-4 h-4 text-emerald-400" /> Operational Reliability Curve R(t)
              </h3>
              <p className="text-xs text-slate-400">Exponential failure model R(t) = e^(-λt)</p>
            </div>
            <button
              onClick={() => onNavigate('performance')}
              className="text-xs text-emerald-400 hover:underline font-semibold"
            >
              Performance →
            </button>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={reliabilityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} />
                <YAxis domain={[50, 100]} stroke="#94a3b8" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem' }}
                />
                <Line type="monotone" dataKey="Reliability" stroke="#10b981" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
