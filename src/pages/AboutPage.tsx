import React from 'react';
import { BookOpen, Code2, Calculator, CheckCircle2 } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Title Banner */}
      <div className="bg-gradient-to-r from-emerald-950/80 via-slate-900 to-slate-900 border border-emerald-500/40 rounded-2xl p-8 shadow-2xl space-y-3">
        <div className="flex items-center space-x-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
          <BookOpen className="w-4 h-4" />
          <span>Academic Capstone Presentation Project</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
          Statistical Performance Evaluation of Renewable Energy Systems
        </h1>
        <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">
          This project applies probabilistic and statistical methods to evaluate the performance, reliability, variability, and uncertainty of renewable energy systems. The application simulates renewable energy generation and uses statistical analysis, probability distributions, regression, Monte Carlo simulation, confidence intervals, and risk analysis to compare solar, wind, and hybrid systems.
        </p>
      </div>

      {/* Grid: Mathematical Concepts & Technology Stack */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Concepts Covered */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Calculator className="w-5 h-5 text-emerald-400" /> Probabilistic Mathematics Concepts
          </h3>
          <ul className="space-y-2 text-xs text-slate-300">
            {[
              'Mean, Median, Mode (Central Tendency)',
              'Variance, Standard Deviation, IQR, Coeff of Variation',
              'Probability P(X > threshold) & Empirical CDF',
              'Probability Distributions: Normal, Weibull, Binomial, Poisson',
              'Expected Value E(X) = ∑ x · P(x)',
              'Pearson Correlation Matrix & Heatmap',
              'Simple Linear Regression (y = ax + b) & R² Coefficient',
              'Monte Carlo Simulation (1,000 - 50,000 runs)',
              'Confidence Intervals (90%, 95%, 99%)',
              'System Reliability R(t) = e^(-λt) & Loss-of-Load Risk',
            ].map((concept, idx) => (
              <li key={idx} className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{concept}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Technologies Used */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Code2 className="w-5 h-5 text-sky-400" /> System Technology Architecture
          </h3>
          <div className="space-y-3 text-xs text-slate-300">
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="font-bold text-emerald-400 block mb-0.5">Frontend UI Framework</span>
              <p className="text-slate-400">Vite + React 18 + TypeScript + Tailwind CSS styling</p>
            </div>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="font-bold text-sky-400 block mb-0.5">Visualization Library</span>
              <p className="text-slate-400">Recharts (Responsive Line, Area, Bar, Scatter, Radar charts)</p>
            </div>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="font-bold text-amber-400 block mb-0.5">Mathematical Engine</span>
              <p className="text-slate-400">Custom TypeScript probabilistic math layer &amp; KaTeX formula rendering</p>
            </div>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="font-bold text-indigo-400 block mb-0.5">Presentation &amp; Export</span>
              <p className="text-slate-400">Canvas Confetti, CSV/JSON data export, and Print-to-PDF reports</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
