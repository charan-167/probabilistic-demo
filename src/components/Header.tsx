import React from 'react';
import { Sun, Wind, Layers, RefreshCw, BookOpen } from 'lucide-react';
import type { EnergySystemType } from '../types';
import type { NavPageId } from './Sidebar';

interface HeaderProps {
  currentPage: NavPageId;
  selectedSystem: EnergySystemType;
  onGenerateNewData: () => void;
  onOpenAbout: () => void;
  onStartDemo: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  selectedSystem,
  onGenerateNewData,
  onOpenAbout,
}) => {
  const pageTitles: Record<NavPageId, { title: string; subtitle: string }> = {
    dashboard: {
      title: 'Statistical Evaluation Dashboard',
      subtitle: 'Real-time performance metrics, generation trends, and probabilistic overview',
    },
    simulation: {
      title: 'Module 1 — Renewable Energy Data Simulation',
      subtitle: 'Configure irradiance, wind power curves, temperature, and stochastic parameters',
    },
    statistics: {
      title: 'Module 2 — Central Tendency & Dispersion',
      subtitle: 'Mean, median, mode, variance, standard deviation, IQR, and percentiles',
    },
    probability: {
      title: 'Module 2 — Empirical Probability Analysis',
      subtitle: 'Threshold probabilities P(X > threshold), failure likelihoods, and demand satisfaction',
    },
    distributions: {
      title: 'Module 2 — Probability Distributions',
      subtitle: 'Normal, Weibull, Binomial, and Poisson probability density fitting and interpretations',
    },
    'expected-value': {
      title: 'Module 2 — Expected Value E(X)',
      subtitle: 'Discrete and binned expected value calculation E(X) = ∑ x · P(x)',
    },
    'correlation-regression': {
      title: 'Module 2 — Correlation & Regression Analysis',
      subtitle: 'Pearson matrix heatmap, scatter plots, linear regression y = ax + b, and R² analysis',
    },
    performance: {
      title: 'Module 3 — Performance Indicators',
      subtitle: 'Capacity factor, efficiency, performance ratio, availability, and reliability curves',
    },
    comparison: {
      title: 'Module 3 — Multi-System Comparison',
      subtitle: 'Comparative radar charts, statistical summaries, and dynamic recommendation engine',
    },
    'monte-carlo': {
      title: 'Module 4 — Monte Carlo Simulation',
      subtitle: 'Stochastic iteration modeling (1k to 50k runs) and empirical confidence intervals',
    },
    risk: {
      title: 'Module 4 — Risk & Uncertainty Dashboard',
      subtitle: 'Downside tail risk, equipment failure probabilities, and composite risk scoring',
    },
    forecasting: {
      title: 'Module 4 — Energy Yield Forecasting',
      subtitle: 'Multi-day seasonal trend decomposition with 95% confidence prediction bands',
    },
    'what-if': {
      title: 'Scenario Simulator — What-If Analysis',
      subtitle: 'Side-by-side comparison of baseline metrics vs modified weather/system scenarios',
    },
    'data-table': {
      title: 'Data Management — Hourly Observations',
      subtitle: 'Searchable, filterable, sortable dataset table with CSV and JSON exports',
    },
    reports: {
      title: 'Automated Academic Report Generation',
      subtitle: 'Comprehensive capstone project report with dynamic conclusions and PDF export',
    },
    settings: {
      title: 'System Settings & Configuration',
      subtitle: 'Unit preferences, confidence level settings, and dataset management',
    },
    about: {
      title: 'About Academic Capstone Project',
      subtitle: 'Probabilistic mathematics curriculum, methodologies, equations, and system architecture',
    },
  };

  const currentInfo = pageTitles[currentPage] || { title: 'Renewable Analytics', subtitle: 'Academic Evaluation' };

  return (
    <header className="bg-slate-900/90 border-b border-slate-800 px-6 py-4 flex flex-wrap items-center justify-between gap-4 sticky top-0 z-20 backdrop-blur-md">
      {/* Title Area */}
      <div>
        <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
          {currentInfo.title}
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">{currentInfo.subtitle}</p>
      </div>

      {/* Action Controls */}
      <div className="flex items-center space-x-3">
        {/* Active System Badge */}
        <div className="flex items-center space-x-2 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800 text-xs font-semibold">
          <span className="text-[10px] text-slate-500 uppercase tracking-wider">Active System:</span>
          {selectedSystem === 'solar' && (
            <span className="flex items-center text-amber-400">
              <Sun className="w-3.5 h-3.5 mr-1" /> Solar Energy
            </span>
          )}
          {selectedSystem === 'wind' && (
            <span className="flex items-center text-sky-400">
              <Wind className="w-3.5 h-3.5 mr-1" /> Wind Energy
            </span>
          )}
          {selectedSystem === 'hybrid' && (
            <span className="flex items-center text-emerald-400">
              <Layers className="w-3.5 h-3.5 mr-1" /> Hybrid Solar-Wind
            </span>
          )}
        </div>

        {/* Generate New Data Button */}
        <button
          onClick={onGenerateNewData}
          className="flex items-center space-x-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition-colors"
          title="Re-run Simulation with Random Weather Variates"
        >
          <RefreshCw className="w-3.5 h-3.5 text-emerald-400" />
          <span>Generate Data</span>
        </button>

        {/* About Project Info Button */}
        <button
          onClick={onOpenAbout}
          className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl border border-slate-700 transition-colors"
          title="Project Methodology & Mathematics Guide"
        >
          <BookOpen className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
