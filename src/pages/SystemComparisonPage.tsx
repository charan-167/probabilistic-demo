import React from 'react';
import { GitCompare, Trophy } from 'lucide-react';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import type { SystemComparisonResult } from '../types';

interface SystemComparisonPageProps {
  comparison: SystemComparisonResult;
}

export const SystemComparisonPage: React.FC<SystemComparisonPageProps> = ({ comparison }) => {
  const { solar, wind, hybrid, winningSystem, scores } = comparison;

  // Multi-Axis Radar Chart Data
  const radarData = [
    { subject: 'Avg Output', Solar: Math.min(100, (solar.mean / Math.max(solar.mean, wind.mean, hybrid.mean)) * 100), Wind: Math.min(100, (wind.mean / Math.max(solar.mean, wind.mean, hybrid.mean)) * 100), Hybrid: Math.min(100, (hybrid.mean / Math.max(solar.mean, wind.mean, hybrid.mean)) * 100) },
    { subject: 'Cap Factor', Solar: solar.capacityFactor * 2, Wind: wind.capacityFactor * 2, Hybrid: hybrid.capacityFactor * 2 },
    { subject: 'Reliability', Solar: solar.reliability, Wind: wind.reliability, Hybrid: hybrid.reliability },
    { subject: 'Availability', Solar: solar.availability, Wind: wind.availability, Hybrid: hybrid.availability },
    { subject: 'Stability', Solar: Math.max(0, 100 - solar.coeffOfVariation), Wind: Math.max(0, 100 - wind.coeffOfVariation), Hybrid: Math.max(0, 100 - hybrid.coeffOfVariation) },
  ];

  // Grouped Bar Chart Data
  const barData = [
    { metric: 'Capacity Factor (%)', Solar: Number(solar.capacityFactor.toFixed(1)), Wind: Number(wind.capacityFactor.toFixed(1)), Hybrid: Number(hybrid.capacityFactor.toFixed(1)) },
    { metric: 'Reliability (%)', Solar: Number(solar.reliability.toFixed(1)), Wind: Number(wind.reliability.toFixed(1)), Hybrid: Number(hybrid.reliability.toFixed(1)) },
    { metric: 'Availability (%)', Solar: Number(solar.availability.toFixed(1)), Wind: Number(wind.availability.toFixed(1)), Hybrid: Number(hybrid.availability.toFixed(1)) },
    { metric: 'Performance Ratio (%)', Solar: Number(solar.performanceRatio.toFixed(1)), Wind: Number(wind.performanceRatio.toFixed(1)), Hybrid: Number(hybrid.performanceRatio.toFixed(1)) },
  ];

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-sky-400 uppercase tracking-wider mb-1">
            <GitCompare className="w-4 h-4" />
            <span>Module 3 — Multi-System Evaluation</span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">Solar vs Wind vs Hybrid System Comparison</h2>
          <p className="text-xs text-slate-400 mt-1">
            Quantitative multi-criteria comparison identifying optimal system architectures based on reliability, output, and risk.
          </p>
        </div>
      </div>

      {/* Dynamic Recommendation Engine Winner Banner */}
      <div className="bg-gradient-to-r from-amber-950/60 via-slate-900 to-emerald-950/60 border border-amber-500/40 rounded-2xl p-6 shadow-2xl space-y-4">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-amber-500/20 text-amber-400 rounded-xl border border-amber-500/30">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Automated Decision Matrix Result</span>
            <h3 className="text-2xl font-extrabold text-white capitalize">
              Best Overall Winner: <span className="text-emerald-400">{winningSystem.bestOverall} System</span>
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <span className="text-slate-400 text-[10px] uppercase font-bold block">Most Reliable</span>
            <span className="text-emerald-400 font-extrabold capitalize text-sm">{winningSystem.mostReliable}</span>
          </div>
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <span className="text-slate-400 text-[10px] uppercase font-bold block">Highest Yield</span>
            <span className="text-amber-400 font-extrabold capitalize text-sm">{winningSystem.highestOutput}</span>
          </div>
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <span className="text-slate-400 text-[10px] uppercase font-bold block">Lowest Risk</span>
            <span className="text-sky-400 font-extrabold capitalize text-sm">{winningSystem.lowestRisk}</span>
          </div>
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <span className="text-slate-400 text-[10px] uppercase font-bold block">Most Stable</span>
            <span className="text-indigo-400 font-extrabold capitalize text-sm">{winningSystem.mostStable}</span>
          </div>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
        <h3 className="text-sm font-bold text-white">Full Parameter Comparison Matrix</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-950 text-slate-400 border-b border-slate-800">
                <th className="py-3 px-4">Evaluation Parameter</th>
                <th className="py-3 px-4 font-bold text-amber-400 text-center">Solar System</th>
                <th className="py-3 px-4 font-bold text-sky-400 text-center">Wind System</th>
                <th className="py-3 px-4 font-bold text-emerald-400 text-center">Hybrid Solar-Wind</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              <tr>
                <td className="py-2.5 px-4 font-semibold">Average Generation (kWh/day)</td>
                <td className="py-2.5 px-4 text-center font-mono">{solar.mean.toFixed(1)}</td>
                <td className="py-2.5 px-4 text-center font-mono">{wind.mean.toFixed(1)}</td>
                <td className="py-2.5 px-4 text-center font-mono font-bold text-emerald-300">{hybrid.mean.toFixed(1)}</td>
              </tr>
              <tr>
                <td className="py-2.5 px-4 font-semibold">Maximum Generation (kWh/day)</td>
                <td className="py-2.5 px-4 text-center font-mono">{solar.max.toFixed(1)}</td>
                <td className="py-2.5 px-4 text-center font-mono">{wind.max.toFixed(1)}</td>
                <td className="py-2.5 px-4 text-center font-mono font-bold text-emerald-300">{hybrid.max.toFixed(1)}</td>
              </tr>
              <tr>
                <td className="py-2.5 px-4 font-semibold">System Efficiency (%)</td>
                <td className="py-2.5 px-4 text-center font-mono">{solar.systemEfficiency.toFixed(1)}%</td>
                <td className="py-2.5 px-4 text-center font-mono">{wind.systemEfficiency.toFixed(1)}%</td>
                <td className="py-2.5 px-4 text-center font-mono font-bold text-emerald-300">{hybrid.systemEfficiency.toFixed(1)}%</td>
              </tr>
              <tr>
                <td className="py-2.5 px-4 font-semibold">Capacity Factor (%)</td>
                <td className="py-2.5 px-4 text-center font-mono">{solar.capacityFactor.toFixed(1)}%</td>
                <td className="py-2.5 px-4 text-center font-mono">{wind.capacityFactor.toFixed(1)}%</td>
                <td className="py-2.5 px-4 text-center font-mono font-bold text-emerald-300">{hybrid.capacityFactor.toFixed(1)}%</td>
              </tr>
              <tr>
                <td className="py-2.5 px-4 font-semibold">Reliability R(t) (%)</td>
                <td className="py-2.5 px-4 text-center font-mono">{solar.reliability.toFixed(1)}%</td>
                <td className="py-2.5 px-4 text-center font-mono">{wind.reliability.toFixed(1)}%</td>
                <td className="py-2.5 px-4 text-center font-mono font-bold text-emerald-300">{hybrid.reliability.toFixed(1)}%</td>
              </tr>
              <tr>
                <td className="py-2.5 px-4 font-semibold">Variance (s²)</td>
                <td className="py-2.5 px-4 text-center font-mono">{solar.sampleVariance.toFixed(1)}</td>
                <td className="py-2.5 px-4 text-center font-mono">{wind.sampleVariance.toFixed(1)}</td>
                <td className="py-2.5 px-4 text-center font-mono font-bold text-emerald-300">{hybrid.sampleVariance.toFixed(1)}</td>
              </tr>
              <tr>
                <td className="py-2.5 px-4 font-semibold">Standard Deviation (s)</td>
                <td className="py-2.5 px-4 text-center font-mono">{solar.sampleStdDev.toFixed(1)}</td>
                <td className="py-2.5 px-4 text-center font-mono">{wind.sampleStdDev.toFixed(1)}</td>
                <td className="py-2.5 px-4 text-center font-mono font-bold text-emerald-300">{hybrid.sampleStdDev.toFixed(1)}</td>
              </tr>
              <tr>
                <td className="py-2.5 px-4 font-semibold">Availability (%)</td>
                <td className="py-2.5 px-4 text-center font-mono">{solar.availability.toFixed(1)}%</td>
                <td className="py-2.5 px-4 text-center font-mono">{wind.availability.toFixed(1)}%</td>
                <td className="py-2.5 px-4 text-center font-mono font-bold text-emerald-300">{hybrid.availability.toFixed(1)}%</td>
              </tr>
              <tr>
                <td className="py-2.5 px-4 font-semibold">Performance Ratio (%)</td>
                <td className="py-2.5 px-4 text-center font-mono">{solar.performanceRatio.toFixed(1)}%</td>
                <td className="py-2.5 px-4 text-center font-mono">{wind.performanceRatio.toFixed(1)}%</td>
                <td className="py-2.5 px-4 text-center font-mono font-bold text-emerald-300">{hybrid.performanceRatio.toFixed(1)}%</td>
              </tr>
              <tr className="bg-slate-950 font-bold border-t-2 border-slate-700">
                <td className="py-3 px-4 text-white">Composite Multi-Criteria Score</td>
                <td className="py-3 px-4 text-center text-amber-400 font-extrabold text-sm">{scores.solar} / 100</td>
                <td className="py-3 px-4 text-center text-sky-400 font-extrabold text-sm">{scores.wind} / 100</td>
                <td className="py-3 px-4 text-center text-emerald-400 font-extrabold text-sm">{scores.hybrid} / 100</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Visual Charts: Radar & Grouped Bar */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Radar Chart */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-white">Multi-Dimensional Performance Radar</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="subject" stroke="#94a3b8" fontSize={11} />
                <PolarRadiusAxis domain={[0, 100]} stroke="#94a3b8" fontSize={10} />
                <Radar name="Solar" dataKey="Solar" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.3} />
                <Radar name="Wind" dataKey="Wind" stroke="#0284c7" fill="#0284c7" fillOpacity={0.3} />
                <Radar name="Hybrid" dataKey="Hybrid" stroke="#10b981" fill="#10b981" fillOpacity={0.4} />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Grouped Bar Chart */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-white">Key Performance Indicators Comparison</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                <XAxis dataKey="metric" stroke="#94a3b8" fontSize={11} />
                <YAxis domain={[0, 100]} stroke="#94a3b8" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem' }} />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Bar dataKey="Solar" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Wind" fill="#0284c7" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Hybrid" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
