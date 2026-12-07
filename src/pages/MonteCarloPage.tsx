import React, { useState } from 'react';
import { Dices, Play, RefreshCw, HelpCircle, Award } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import type { MonteCarloResults, StatisticalSummary } from '../types';
import { runMonteCarloSimulation } from '../math/monteCarloEngine';

interface MonteCarloPageProps {
  stats: StatisticalSummary;
  equipmentFailureProb: number;
  weatherVariability: number;
  onOpenMathModal: (key: string, val?: string | number) => void;
}

export const MonteCarloPage: React.FC<MonteCarloPageProps> = ({
  stats,
  equipmentFailureProb,
  weatherVariability,
  onOpenMathModal,
}) => {
  const [iterations, setIterations] = useState<number>(10000);
  const [targetThreshold, setTargetThreshold] = useState<number>(Math.round(stats.mean));
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(100);

  // Initial simulation run
  const [results, setResults] = useState<MonteCarloResults>(() =>
    runMonteCarloSimulation({
      iterations: 10000,
      meanEnergy: stats.mean,
      stdDevEnergy: stats.sampleStdDev,
      failureProb: equipmentFailureProb,
      weatherUncertainty: weatherVariability,
      targetEnergyThreshold: Math.round(stats.mean),
    })
  );

  const handleRunSimulation = (selectedIterations?: number) => {
    const iterCount = selectedIterations || iterations;
    setIsRunning(true);
    setProgress(0);

    setTimeout(() => {
      const res = runMonteCarloSimulation(
        {
          iterations: iterCount,
          meanEnergy: stats.mean,
          stdDevEnergy: stats.sampleStdDev,
          failureProb: equipmentFailureProb,
          weatherUncertainty: weatherVariability,
          targetEnergyThreshold: targetThreshold,
        },
        pct => setProgress(pct)
      );
      setResults(res);
      setIsRunning(false);
    }, 50);
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
            <Dices className="w-4 h-4" />
            <span>Module 4 — Stochastic Simulation Engine</span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">Monte Carlo Stochastic Yield Simulation</h2>
          <p className="text-xs text-slate-400 mt-1">
            Runs thousands of random trial iterations modeling meteorological noise, component failures, and empirical confidence intervals.
          </p>
        </div>

        <button
          onClick={() => onOpenMathModal('monteCarlo', `${results.mean.toFixed(2)} kWh mean`)}
          className="text-xs text-slate-400 hover:text-emerald-400 flex items-center gap-1 bg-slate-800 px-3 py-2 rounded-xl border border-slate-700"
        >
          <HelpCircle className="w-4 h-4" /> Math Formula
        </button>
      </div>

      {/* Control Toolbar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Iterations Preset</label>
            <div className="grid grid-cols-4 gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800">
              {[1000, 5000, 10000, 50000].map(iter => (
                <button
                  key={iter}
                  onClick={() => {
                    setIterations(iter);
                    handleRunSimulation(iter);
                  }}
                  className={`py-1.5 rounded-lg text-xs font-bold transition-all ${
                    iterations === iter
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {iter >= 1000 ? `${iter / 1000}k` : iter}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Target Yield Threshold (kWh)</label>
            <input
              type="number"
              value={targetThreshold}
              onChange={e => setTargetThreshold(Number(e.target.value))}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
            />
          </div>

          <div className="pt-5">
            <button
              onClick={() => handleRunSimulation()}
              disabled={isRunning}
              className="w-full py-2.5 bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold text-xs rounded-xl shadow-lg shadow-emerald-950/40 flex items-center justify-center space-x-2 transition-all disabled:opacity-50"
            >
              {isRunning ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
              <span>{isRunning ? `Simulating ${progress.toFixed(0)}%...` : `Run ${iterations.toLocaleString()} Iterations`}</span>
            </button>
          </div>
        </div>

        {/* Progress Bar indicator */}
        {isRunning && (
          <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800">
            <div
              className="bg-emerald-500 h-full transition-all duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
      </div>

      {/* Main Results Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Histogram Distribution of Monte Carlo Results */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white">Monte Carlo Output Yield Frequency Histogram</h3>
              <p className="text-xs text-slate-400">Frequency distribution across {results.iterations.toLocaleString()} simulated runs</p>
            </div>
          </div>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={results.histogram}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                <XAxis dataKey="binStart" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem' }} />
                <Bar dataKey="frequency" name="Frequency (%)" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Col: Monte Carlo Statistics & Confidence Intervals */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Award className="w-4 h-4 text-emerald-400" /> Empirical Results &amp; Confidence Bounds
          </h3>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between items-center bg-slate-950 px-3 py-2 rounded-lg border border-slate-800">
              <span className="text-slate-400">Simulated Mean:</span>
              <span className="font-bold text-white font-mono">{results.mean.toFixed(2)} kWh</span>
            </div>
            <div className="flex justify-between items-center bg-slate-950 px-3 py-2 rounded-lg border border-slate-800">
              <span className="text-slate-400">Std Deviation:</span>
              <span className="font-bold text-emerald-400 font-mono">±{results.stdDev.toFixed(2)} kWh</span>
            </div>
            <div className="flex justify-between items-center bg-slate-950 px-3 py-2 rounded-lg border border-emerald-500/30">
              <span className="text-slate-300 font-semibold">90% CI for Mean:</span>
              <span className="font-bold text-emerald-300 font-mono">
                [{results.ci90[0].toFixed(1)}, {results.ci90[1].toFixed(1)}]
              </span>
            </div>
            <div className="flex justify-between items-center bg-slate-950 px-3 py-2 rounded-lg border border-emerald-500/40">
              <span className="text-slate-300 font-semibold">95% CI for Mean:</span>
              <span className="font-bold text-emerald-400 font-mono">
                [{results.ci95[0].toFixed(1)}, {results.ci95[1].toFixed(1)}]
              </span>
            </div>
            <div className="flex justify-between items-center bg-slate-950 px-3 py-2 rounded-lg border border-emerald-500/30">
              <span className="text-slate-300 font-semibold">99% CI for Mean:</span>
              <span className="font-bold text-emerald-300 font-mono">
                [{results.ci99[0].toFixed(1)}, {results.ci99[1].toFixed(1)}]
              </span>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-3 space-y-2">
            <div className="flex justify-between items-center bg-emerald-950/40 p-2.5 rounded-xl border border-emerald-500/30">
              <span className="text-xs font-semibold text-emerald-400">Target P(X ≥ {targetThreshold}):</span>
              <span className="text-base font-extrabold text-white">{results.probAchievingTarget.toFixed(1)}%</span>
            </div>
            <div className="flex justify-between items-center bg-rose-950/40 p-2.5 rounded-xl border border-rose-500/30">
              <span className="text-xs font-semibold text-rose-400">Downside Deficit Risk:</span>
              <span className="text-base font-extrabold text-white">{results.downsideRiskProb.toFixed(1)}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
