import React, { useState } from 'react';
import { TrendingUp, HelpCircle, Calculator, Grid, Activity } from 'lucide-react';
import { ResponsiveContainer, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Line, ComposedChart } from 'recharts';
import type { CorrelationMatrix, HourlyDataPoint, LinearRegressionResult } from '../types';
import { calculateCorrelationMatrix, calculateLinearRegression, interpretCorrelation } from '../math/regressionEngine';

interface CorrelationRegressionPageProps {
  hourlyData: HourlyDataPoint[];
  onOpenMathModal: (key: string, val?: string | number) => void;
}

export const CorrelationRegressionPage: React.FC<CorrelationRegressionPageProps> = ({
  hourlyData,
  onOpenMathModal,
}) => {
  const [regressionPair, setRegressionPair] = useState<'solar' | 'wind'>('solar');

  const irradianceVals = hourlyData.map(d => d.solarIrradiance);
  const windVals = hourlyData.map(d => d.windSpeed);
  const tempVals = hourlyData.map(d => d.temperature);
  const solarGenVals = hourlyData.map(d => d.solarGeneration);
  const windGenVals = hourlyData.map(d => d.windGeneration);
  const totalGenVals = hourlyData.map(d => d.totalGeneration);

  const correlationMatrix: CorrelationMatrix = calculateCorrelationMatrix([
    { name: 'Irradiance', values: irradianceVals },
    { name: 'Wind Speed', values: windVals },
    { name: 'Temperature', values: tempVals },
    { name: 'Solar Gen', values: solarGenVals },
    { name: 'Wind Gen', values: windGenVals },
    { name: 'Total Output', values: totalGenVals },
  ]);

  const xVals = regressionPair === 'solar' ? irradianceVals : windVals;
  const yVals = regressionPair === 'solar' ? solarGenVals : windGenVals;
  const xLabel = regressionPair === 'solar' ? 'Solar Irradiance (W/m²)' : 'Wind Speed (m/s)';
  const yLabel = regressionPair === 'solar' ? 'Solar Yield (kWh)' : 'Wind Yield (kWh)';

  const regressionResult: LinearRegressionResult = calculateLinearRegression(xVals, yVals, xLabel, yLabel);
  const interp = interpretCorrelation(regressionResult.pearsonR);

  const scatterPoints = regressionResult.points.slice(0, 200).map(p => ({
    x: Number(p.x.toFixed(1)),
    y: Number(p.y.toFixed(2)),
    predictedY: Number(p.predictedY.toFixed(2)),
  }));

  const linePoints = [...scatterPoints].sort((a, b) => a.x - b.x);

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-sky-400 uppercase tracking-wider mb-1">
            <TrendingUp className="w-4 h-4" />
            <span>Module 2 — Statistical Modeling</span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">Correlation Matrix &amp; Linear Regression</h2>
          <p className="text-xs text-slate-400 mt-1">
            Pearson correlation heatmap matrix and simple linear regression modeling y = a x + b with R² coefficient.
          </p>
        </div>
      </div>

      {/* 1. Correlation Matrix Heatmap */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Grid className="w-4 h-4 text-emerald-400" /> Pearson Correlation Matrix Heatmap
          </h3>
          <button
            onClick={() => onOpenMathModal('correlation')}
            className="text-xs text-slate-400 hover:text-emerald-400 flex items-center gap-1"
          >
            <HelpCircle className="w-4 h-4" /> Correlation Formula
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-center text-xs">
            <thead>
              <tr className="bg-slate-950 text-slate-400">
                <th className="py-2.5 px-3 text-left">Variable</th>
                {correlationMatrix.variables.map((v, i) => (
                  <th key={i} className="py-2.5 px-3 font-semibold">{v}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {correlationMatrix.variables.map((varName, rowIdx) => (
                <tr key={rowIdx}>
                  <td className="py-2.5 px-3 text-left font-bold text-slate-300 bg-slate-950">{varName}</td>
                  {correlationMatrix.matrix[rowIdx].map((val, colIdx) => {
                    let cellBg = 'bg-slate-900 text-slate-300';
                    if (rowIdx === colIdx) cellBg = 'bg-slate-800 font-bold text-white';
                    else if (val >= 0.8) cellBg = 'bg-emerald-500/30 text-emerald-300 font-bold border border-emerald-500/40';
                    else if (val >= 0.5) cellBg = 'bg-emerald-500/15 text-emerald-400';
                    else if (val <= -0.4) cellBg = 'bg-rose-500/20 text-rose-300 font-bold border border-rose-500/40';

                    return (
                      <td key={colIdx} className={`py-2.5 px-3 ${cellBg} font-mono`}>
                        {val > 0 && rowIdx !== colIdx ? `+${val.toFixed(2)}` : val.toFixed(2)}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 2. Linear Regression Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Scatter Plot + Fitted Regression Line */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Activity className="w-4 h-4 text-sky-400" /> Linear Regression Line &amp; Scatter Plot
              </h3>
              <p className="text-xs text-slate-400">Observed weather vs energy output scatter</p>
            </div>

            <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800">
              <button
                onClick={() => setRegressionPair('solar')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  regressionPair === 'solar'
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                    : 'text-slate-400'
                }`}
              >
                Solar Irradiance
              </button>
              <button
                onClick={() => setRegressionPair('wind')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  regressionPair === 'wind'
                    ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30'
                    : 'text-slate-400'
                }`}
              >
                Wind Speed
              </button>
            </div>
          </div>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={linePoints}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                <XAxis dataKey="x" name={xLabel} stroke="#94a3b8" fontSize={11} />
                <YAxis dataKey="y" name={yLabel} stroke="#94a3b8" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem' }} />
                <Scatter name="Observations" dataKey="y" fill="#10b981" opacity={0.6} />
                <Line type="linear" dataKey="predictedY" name="Regression Line" stroke="#f59e0b" strokeWidth={3} dot={false} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Col: Regression Equation & R² Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Calculator className="w-4 h-4 text-emerald-400" /> Regression Coefficients
          </h3>

          <div className="bg-slate-950 p-4 rounded-xl border border-amber-500/30 text-center">
            <span className="text-[10px] text-amber-400 uppercase tracking-wider block mb-1">Fitted Linear Equation</span>
            <p className="text-sm font-bold font-mono text-white">{regressionResult.equation}</p>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between items-center bg-slate-950 px-3 py-2 rounded-lg border border-slate-800">
              <span className="text-slate-400">Slope (a):</span>
              <span className="font-bold text-emerald-400">{regressionResult.slope.toFixed(4)}</span>
            </div>
            <div className="flex justify-between items-center bg-slate-950 px-3 py-2 rounded-lg border border-slate-800">
              <span className="text-slate-400">Y-Intercept (b):</span>
              <span className="font-bold text-emerald-400">{regressionResult.intercept.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center bg-slate-950 px-3 py-2 rounded-lg border border-slate-800">
              <span className="text-slate-400">Pearson Correlation (r):</span>
              <span className="font-bold text-sky-400">{regressionResult.pearsonR.toFixed(3)}</span>
            </div>
            <div className="flex justify-between items-center bg-slate-950 px-3 py-2 rounded-lg border border-emerald-500/40">
              <span className="text-slate-300 font-semibold">R² Coefficient:</span>
              <span className="font-bold text-amber-400 text-sm">{(regressionResult.r2 * 100).toFixed(1)}%</span>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-3">
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Academic Interpretation</h4>
            <p className="text-xs text-slate-300 leading-relaxed bg-emerald-950/20 p-3 rounded-xl border border-emerald-900/40">
              {interp.description} An R² of {(regressionResult.r2 * 100).toFixed(1)}% confirms that {(regressionResult.r2 * 100).toFixed(1)}% of generation variance is directly explained by weather inputs.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
