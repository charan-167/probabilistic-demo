import React from 'react';
import {
  LayoutDashboard,
  Cpu,
  BarChart3,
  Percent,
  Gauge,
  GitCompare,
  Dices,
  ShieldAlert,
  TrendingUp,
  Sliders,
  Table,
  FileText,
  Settings,
  Info,
  Rocket,
  Sun,
  Wind,
  Layers,
} from 'lucide-react';
import type { EnergySystemType } from '../types';

export type NavPageId =
  | 'dashboard'
  | 'simulation'
  | 'statistics'
  | 'probability'
  | 'distributions'
  | 'expected-value'
  | 'correlation-regression'
  | 'performance'
  | 'comparison'
  | 'monte-carlo'
  | 'risk'
  | 'forecasting'
  | 'what-if'
  | 'data-table'
  | 'reports'
  | 'settings'
  | 'about';

interface SidebarProps {
  currentPage: NavPageId;
  onPageSelect: (page: NavPageId) => void;
  selectedSystem: EnergySystemType;
  onSystemSelect: (system: EnergySystemType) => void;
  onStartDemo: () => void;
  isDemoActive?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentPage,
  onPageSelect,
  selectedSystem,
  onSystemSelect,
  onStartDemo,
  isDemoActive,
}) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'simulation', label: 'Data Simulation', icon: Cpu },
    { id: 'statistics', label: 'Statistical Analysis', icon: BarChart3 },
    { id: 'probability', label: 'Probability Analysis', icon: Percent },
    { id: 'distributions', label: 'Probability Distributions', icon: BarChart3 },
    { id: 'expected-value', label: 'Expected Value E(X)', icon: Percent },
    { id: 'correlation-regression', label: 'Correlation & Regression', icon: TrendingUp },
    { id: 'performance', label: 'Performance Evaluation', icon: Gauge },
    { id: 'comparison', label: 'System Comparison', icon: GitCompare },
    { id: 'monte-carlo', label: 'Monte Carlo Simulation', icon: Dices },
    { id: 'risk', label: 'Risk Analysis', icon: ShieldAlert },
    { id: 'forecasting', label: 'Energy Forecasting', icon: TrendingUp },
    { id: 'what-if', label: 'What-If Analysis', icon: Sliders },
    { id: 'data-table', label: 'Data Table', icon: Table },
    { id: 'reports', label: 'Report Generation', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'about', label: 'About Project', icon: Info },
  ];

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col h-screen sticky top-0 z-30 select-none">
      {/* App Branding */}
      <div className="p-4 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gradient-to-tr from-emerald-600 to-teal-400 rounded-xl text-white shadow-lg shadow-emerald-950/40">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-white tracking-wide leading-snug">Probabilistic Energy</h1>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-emerald-400">Statistical Evaluator</p>
          </div>
        </div>
      </div>

      {/* System Selector Pills */}
      <div className="p-3 bg-slate-950/60 border-b border-slate-800/80">
        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2 px-1">
          Target Energy System
        </label>
        <div className="grid grid-cols-3 gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => onSystemSelect('solar')}
            className={`flex flex-col items-center py-1.5 px-1 rounded-lg text-xs font-semibold transition-all ${
              selectedSystem === 'solar'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sun className="w-3.5 h-3.5 mb-0.5 text-amber-400" />
            <span className="text-[10px]">Solar</span>
          </button>

          <button
            onClick={() => onSystemSelect('wind')}
            className={`flex flex-col items-center py-1.5 px-1 rounded-lg text-xs font-semibold transition-all ${
              selectedSystem === 'wind'
                ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Wind className="w-3.5 h-3.5 mb-0.5 text-sky-400" />
            <span className="text-[10px]">Wind</span>
          </button>

          <button
            onClick={() => onSystemSelect('hybrid')}
            className={`flex flex-col items-center py-1.5 px-1 rounded-lg text-xs font-semibold transition-all ${
              selectedSystem === 'hybrid'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5 mb-0.5 text-emerald-400" />
            <span className="text-[10px]">Hybrid</span>
          </button>
        </div>
      </div>

      {/* Demo Launcher Button */}
      <div className="px-3 py-2 border-b border-slate-800">
        <button
          onClick={onStartDemo}
          className={`w-full py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center space-x-2 transition-all shadow-lg ${
            isDemoActive
              ? 'bg-gradient-to-r from-amber-500 to-emerald-500 text-slate-950 animate-pulse'
              : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-950/40 hover:shadow-emerald-900/60'
          }`}
        >
          <Rocket className="w-4 h-4" />
          <span>{isDemoActive ? '⚡ Demo Active' : '🚀 Start Demo Mode'}</span>
        </button>
      </div>

      {/* Navigation Scroll Area */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-1 custom-scrollbar">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onPageSelect(item.id as NavPageId)}
              className={`w-full flex items-center space-x-3 px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                isActive
                  ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-semibold shadow-md shadow-emerald-950/20'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-slate-400'}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Academic Capstone Footer Badge */}
      <div className="p-3 bg-slate-950/80 border-t border-slate-800 text-[10px] text-slate-500">
        <p className="font-semibold text-slate-400">Probabilistic Mathematics</p>
        <p className="text-[9px] text-slate-500">Academic Capstone Evaluation Platform</p>
      </div>
    </aside>
  );
};
