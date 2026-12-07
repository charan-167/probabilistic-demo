import React from 'react';
import { HelpCircle, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  unit?: string;
  subtitle?: string;
  icon: React.ReactNode;
  trend?: {
    value: string;
    direction: 'up' | 'down' | 'neutral';
    label?: string;
  };
  colorScheme?: 'emerald' | 'sky' | 'amber' | 'indigo' | 'rose';
  onInfoClick?: () => void;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  unit,
  subtitle,
  icon,
  trend,
  colorScheme = 'emerald',
  onInfoClick,
}) => {
  const colorMap = {
    emerald: {
      border: 'border-emerald-500/20 hover:border-emerald-500/40',
      iconBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      glow: 'shadow-emerald-950/20',
      accent: 'text-emerald-400',
    },
    sky: {
      border: 'border-sky-500/20 hover:border-sky-500/40',
      iconBg: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
      glow: 'shadow-sky-950/20',
      accent: 'text-sky-400',
    },
    amber: {
      border: 'border-amber-500/20 hover:border-amber-500/40',
      iconBg: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
      glow: 'shadow-amber-950/20',
      accent: 'text-amber-400',
    },
    indigo: {
      border: 'border-indigo-500/20 hover:border-indigo-500/40',
      iconBg: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
      glow: 'shadow-indigo-950/20',
      accent: 'text-indigo-400',
    },
    rose: {
      border: 'border-rose-500/20 hover:border-rose-500/40',
      iconBg: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
      glow: 'shadow-rose-950/20',
      accent: 'text-rose-400',
    },
  };

  const currentTheme = colorMap[colorScheme];

  return (
    <div className={`relative bg-slate-900/90 border ${currentTheme.border} rounded-2xl p-5 shadow-xl ${currentTheme.glow} transition-all duration-300 hover:-translate-y-0.5 group`}>
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-3">
          <div className={`p-3 rounded-xl border ${currentTheme.iconBg} transition-transform group-hover:scale-105`}>
            {icon}
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{title}</span>
              {onInfoClick && (
                <button
                  onClick={onInfoClick}
                  className="text-slate-500 hover:text-emerald-400 transition-colors p-0.5"
                  title="View Mathematical Definition & Formula"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            {subtitle && <p className="text-[11px] text-slate-500 mt-0.5">{subtitle}</p>}
          </div>
        </div>

        {trend && (
          <div
            className={`flex items-center space-x-1 px-2 py-0.5 rounded-full text-xs font-medium ${
              trend.direction === 'up'
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                : trend.direction === 'down'
                ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                : 'bg-slate-800 text-slate-400 border border-slate-700'
            }`}
          >
            {trend.direction === 'up' && <TrendingUp className="w-3 h-3" />}
            {trend.direction === 'down' && <TrendingDown className="w-3 h-3" />}
            {trend.direction === 'neutral' && <Minus className="w-3 h-3" />}
            <span>{trend.value}</span>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-baseline justify-between">
        <div className="flex items-baseline space-x-1.5">
          <span className="text-2xl font-extrabold text-white tracking-tight">{value}</span>
          {unit && <span className="text-sm font-semibold text-slate-400">{unit}</span>}
        </div>
      </div>
    </div>
  );
};
