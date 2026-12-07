import React, { useState } from 'react';
import { Sliders } from 'lucide-react';
import type { PerformanceMetrics, SimulationParams, StatisticalSummary } from '../types';
import { generateSimulationDataset } from '../simulation/generator';
import { calculateStatisticalSummary } from '../math/statsEngine';
import { calculatePerformanceMetrics } from '../math/performanceEngine';

interface WhatIfPageProps {
  baselineParams: SimulationParams;
  baselineStats: StatisticalSummary;
  baselinePerf: PerformanceMetrics;
}

export const WhatIfPage: React.FC<WhatIfPageProps> = ({
  baselineParams,
  baselineStats,
  baselinePerf,
}) => {
  const [scenarioParams, setScenarioParams] = useState<SimulationParams>({ ...baselineParams });

  // Recalculate Scenario metrics live
  const { hourlyData } = generateSimulationDataset(scenarioParams);
  const scenarioTotals = hourlyData.map(d => d.totalGeneration);
  const scenarioStats = calculateStatisticalSummary(scenarioTotals);
  const instCap = scenarioParams.panelCapacity + scenarioParams.turbineCapacity;
  const scenarioPerf = calculatePerformanceMetrics(hourlyData, instCap, scenarioParams.systemEfficiency);

  const getDeltaPct = (curr: number, prev: number) => {
    if (prev === 0) return '+0%';
    const pct = ((curr - prev) / prev) * 100;
    const sign = pct >= 0 ? '+' : '';
    return `${sign}${pct.toFixed(1)}%`;
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
            <Sliders className="w-4 h-4" />
            <span>Interactive Scenario Simulator</span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">What-If Parameter Sensitivity Analysis</h2>
          <p className="text-xs text-slate-400 mt-1">
            Modify weather or system parameters to instantly evaluate percentage changes against the baseline scenario.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Col: Parameter Sliders */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-white">Scenario Parameter Controls</h3>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Irradiance (W/m²)</label>
            <input
              type="range"
              min={200}
              max={1200}
              value={scenarioParams.avgSolarIrradiance}
              onChange={e => setScenarioParams({ ...scenarioParams, avgSolarIrradiance: Number(e.target.value) })}
              className="w-full accent-amber-500"
            />
            <span className="text-xs font-bold text-amber-400">{scenarioParams.avgSolarIrradiance} W/m²</span>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Wind Speed (m/s)</label>
            <input
              type="range"
              min={3}
              max={25}
              step={0.5}
              value={scenarioParams.avgWindSpeed}
              onChange={e => setScenarioParams({ ...scenarioParams, avgWindSpeed: Number(e.target.value) })}
              className="w-full accent-sky-500"
            />
            <span className="text-xs font-bold text-sky-400">{scenarioParams.avgWindSpeed} m/s</span>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">System Efficiency (%)</label>
            <input
              type="range"
              min={10}
              max={98}
              value={scenarioParams.systemEfficiency}
              onChange={e => setScenarioParams({ ...scenarioParams, systemEfficiency: Number(e.target.value) })}
              className="w-full accent-emerald-500"
            />
            <span className="text-xs font-bold text-emerald-400">{scenarioParams.systemEfficiency}%</span>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Failure Probability (%)</label>
            <input
              type="range"
              min={0}
              max={10}
              step={0.5}
              value={scenarioParams.equipmentFailureProb}
              onChange={e => setScenarioParams({ ...scenarioParams, equipmentFailureProb: Number(e.target.value) })}
              className="w-full accent-rose-500"
            />
            <span className="text-xs font-bold text-rose-400">{scenarioParams.equipmentFailureProb}%</span>
          </div>
        </div>

        {/* Right 2 Cols: Side-by-side Metric Comparison Table */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-white">Baseline vs New Scenario Comparison</h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-slate-950 text-slate-400 border-b border-slate-800">
                  <th className="py-2.5 px-3">Performance Metric</th>
                  <th className="py-2.5 px-3 text-center">Current Baseline</th>
                  <th className="py-2.5 px-3 text-center">New Scenario</th>
                  <th className="py-2.5 px-3 text-right">Difference (%)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                <tr>
                  <td className="py-2.5 px-3 font-semibold">Total Energy Output (kWh)</td>
                  <td className="py-2.5 px-3 text-center font-mono">{baselinePerf.totalEnergyGeneratedKWh.toFixed(0)}</td>
                  <td className="py-2.5 px-3 text-center font-mono font-bold text-white">{scenarioPerf.totalEnergyGeneratedKWh.toFixed(0)}</td>
                  <td className="py-2.5 px-3 text-right font-bold text-emerald-400">
                    {getDeltaPct(scenarioPerf.totalEnergyGeneratedKWh, baselinePerf.totalEnergyGeneratedKWh)}
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-semibold">Average Generation (kWh/day)</td>
                  <td className="py-2.5 px-3 text-center font-mono">{baselineStats.mean.toFixed(1)}</td>
                  <td className="py-2.5 px-3 text-center font-mono font-bold text-white">{scenarioStats.mean.toFixed(1)}</td>
                  <td className="py-2.5 px-3 text-right font-bold text-emerald-400">
                    {getDeltaPct(scenarioStats.mean, baselineStats.mean)}
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-semibold">Capacity Factor (%)</td>
                  <td className="py-2.5 px-3 text-center font-mono">{baselinePerf.capacityFactor.toFixed(1)}%</td>
                  <td className="py-2.5 px-3 text-center font-mono font-bold text-white">{scenarioPerf.capacityFactor.toFixed(1)}%</td>
                  <td className="py-2.5 px-3 text-right font-bold text-emerald-400">
                    {getDeltaPct(scenarioPerf.capacityFactor, baselinePerf.capacityFactor)}
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-semibold">Reliability R(t) (%)</td>
                  <td className="py-2.5 px-3 text-center font-mono">{baselinePerf.reliability.toFixed(1)}%</td>
                  <td className="py-2.5 px-3 text-center font-mono font-bold text-white">{scenarioPerf.reliability.toFixed(1)}%</td>
                  <td className="py-2.5 px-3 text-right font-bold text-sky-400">
                    {getDeltaPct(scenarioPerf.reliability, baselinePerf.reliability)}
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-semibold">Variability Index (CV %)</td>
                  <td className="py-2.5 px-3 text-center font-mono">{baselineStats.coeffOfVariation.toFixed(1)}%</td>
                  <td className="py-2.5 px-3 text-center font-mono font-bold text-white">{scenarioStats.coeffOfVariation.toFixed(1)}%</td>
                  <td className="py-2.5 px-3 text-right font-bold text-amber-400">
                    {getDeltaPct(scenarioStats.coeffOfVariation, baselineStats.coeffOfVariation)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
