import React from 'react';
import { Percent, HelpCircle, Table } from 'lucide-react';
import { calculateExpectedValue } from '../math/probEngine';
import { KaTeXFormula } from '../components/KaTeXFormula';

interface ExpectedValuePageProps {
  generationValues: number[];
  onOpenMathModal: (key: string, val?: string | number) => void;
}

export const ExpectedValuePage: React.FC<ExpectedValuePageProps> = ({
  generationValues,
  onOpenMathModal,
}) => {
  const evResult = calculateExpectedValue(generationValues, 10);

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">
            <Percent className="w-4 h-4" />
            <span>Module 2 — Mathematical Expectation</span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">Expected Value Calculator E(X) = ∑ x · P(x)</h2>
          <p className="text-xs text-slate-400 mt-1">
            Compute the expected long-term energy yield by integrating discrete yield probability density bins.
          </p>
        </div>

        <button
          onClick={() => onOpenMathModal('expectedValue', `${evResult.expectedValue.toFixed(2)} kWh`)}
          className="text-xs text-slate-400 hover:text-emerald-400 flex items-center gap-1 bg-slate-800 px-3 py-2 rounded-xl border border-slate-700"
        >
          <HelpCircle className="w-4 h-4" /> Math Definition
        </button>
      </div>

      {/* Main Expected Value Highlight Banner */}
      <div className="bg-gradient-to-r from-emerald-950/60 via-slate-900 to-slate-900 border border-emerald-500/40 rounded-2xl p-6 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Calculated Expected Value E(X)</span>
          <h3 className="text-3xl font-extrabold text-white">
            {evResult.expectedValue.toFixed(2)} <span className="text-lg font-semibold text-slate-400">kWh / period</span>
          </h3>
          <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">{evResult.explanation}</p>
        </div>

        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center min-w-[200px]">
          <span className="text-[10px] text-slate-400 uppercase tracking-wider block mb-1">Mathematical Formula</span>
          <KaTeXFormula formula="E(X) = \sum_{i=1}^{n} x_i \cdot P(x_i)" displayMode={true} />
        </div>
      </div>

      {/* Probability Density Binning Breakdown Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <Table className="w-4 h-4 text-emerald-400" /> Probability Bin Breakdown ∑ x_i · P(x_i)
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-950 text-slate-400 border-b border-slate-800">
                <th className="py-2.5 px-3">Bin Index</th>
                <th className="py-2.5 px-3">Yield Range (x_i Center)</th>
                <th className="py-2.5 px-3">Observation Count</th>
                <th className="py-2.5 px-3">Probability P(x_i)</th>
                <th className="py-2.5 px-3 text-right">Contribution x_i · P(x_i)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {evResult.bins.map((b, idx) => (
                <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-2 px-3 font-semibold text-slate-400">Bin #{idx + 1}</td>
                  <td className="py-2 px-3 font-bold text-white">{b.binCenter.toFixed(1)} kWh</td>
                  <td className="py-2 px-3 font-mono text-slate-300">{b.count}</td>
                  <td className="py-2 px-3 font-mono text-emerald-400">{(b.probability * 100).toFixed(1)}%</td>
                  <td className="py-2 px-3 font-bold font-mono text-emerald-300 text-right">
                    +{b.contribution.toFixed(2)} kWh
                  </td>
                </tr>
              ))}
              <tr className="bg-emerald-950/40 font-bold border-t-2 border-emerald-500/40 text-white">
                <td colSpan={4} className="py-3 px-3 uppercase text-emerald-400 tracking-wider">
                  Total Expected Value E(X) = ∑ x_i · P(x_i)
                </td>
                <td className="py-3 px-3 text-right text-base text-emerald-300 font-mono">
                  {evResult.expectedValue.toFixed(2)} kWh
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
