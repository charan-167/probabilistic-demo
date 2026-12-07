import React from 'react';
import { Cpu, RefreshCw, Sun, Wind, Layers, Sparkles, Sliders } from 'lucide-react';
import type { EnergySystemType, SimulationParams } from '../types';
import { PRESET_CONFIGS } from '../simulation/presetData';

interface SimulationPageProps {
  params: SimulationParams;
  onUpdateParams: (newParams: SimulationParams) => void;
  onRunSimulation: () => void;
  onLoadPreset: (presetId: string) => void;
}

export const SimulationPage: React.FC<SimulationPageProps> = ({
  params,
  onUpdateParams,
  onRunSimulation,
  onLoadPreset,
}) => {
  const handleInputChange = (field: keyof SimulationParams, value: any) => {
    onUpdateParams({
      ...params,
      [field]: typeof value === 'number' ? Number(value) : value,
    });
  };

  return (
    <div className="space-y-6">
      {/* Module Overview Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">
            <Cpu className="w-4 h-4" />
            <span>Module 1 — Renewable Data Simulation Engine</span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">Stochastic Data Generation Engine</h2>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            Generates realistic hourly meteorological conditions and energy yields using solar irradiance curves, Weibull wind distributions, temperature coefficients, and stochastic equipment failure models.
          </p>
        </div>

        <button
          onClick={onRunSimulation}
          className="px-5 py-3 bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold text-xs rounded-xl shadow-lg shadow-emerald-950/50 flex items-center space-x-2 transition-all hover:scale-[1.02]"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Run Simulation Now</span>
        </button>
      </div>

      {/* Preset Selector Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
        <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" /> Academic Preset Configurations
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {PRESET_CONFIGS.map(preset => (
            <button
              key={preset.id}
              onClick={() => onLoadPreset(preset.id)}
              className="text-left p-3.5 bg-slate-950/70 border border-slate-800 hover:border-emerald-500/40 rounded-xl transition-all hover:-translate-y-0.5 group"
            >
              <h4 className="text-xs font-bold text-slate-200 group-hover:text-emerald-400">{preset.name}</h4>
              <p className="text-[11px] text-slate-400 mt-1 line-clamp-2 leading-relaxed">{preset.description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Parameters Form Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* System Selection & Core Capacity */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-5">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Layers className="w-4 h-4 text-emerald-400" /> 1. Energy System Architecture
          </h3>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-2">Selected System Type</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'solar', label: 'Solar', icon: Sun, color: 'text-amber-400' },
                { id: 'wind', label: 'Wind', icon: Wind, color: 'text-sky-400' },
                { id: 'hybrid', label: 'Hybrid', icon: Layers, color: 'text-emerald-400' },
              ].map(sys => {
                const Icon = sys.icon;
                const isSelected = params.systemType === sys.id;
                return (
                  <button
                    key={sys.id}
                    onClick={() => handleInputChange('systemType', sys.id as EnergySystemType)}
                    className={`py-3 px-2 rounded-xl text-xs font-bold flex flex-col items-center justify-center border transition-all ${
                      isSelected
                        ? 'bg-slate-800 border-emerald-500 text-white shadow-lg'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Icon className={`w-5 h-5 mb-1 ${sys.color}`} />
                    <span>{sys.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Simulation Duration (Days)</label>
            <div className="flex items-center space-x-3">
              <input
                type="range"
                min={7}
                max={365}
                value={params.days}
                onChange={e => handleInputChange('days', Number(e.target.value))}
                className="flex-1 accent-emerald-500"
              />
              <span className="text-xs font-bold text-emerald-400 w-12 text-right">{params.days} Days</span>
            </div>
            <p className="text-[10px] text-slate-500 mt-1">Total observations: {params.days * 24} hourly data points</p>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Panel Capacity (kW)</label>
            <input
              type="number"
              value={params.panelCapacity}
              onChange={e => handleInputChange('panelCapacity', Number(e.target.value))}
              disabled={params.systemType === 'wind'}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white disabled:opacity-40"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Turbine Capacity (kW)</label>
            <input
              type="number"
              value={params.turbineCapacity}
              onChange={e => handleInputChange('turbineCapacity', Number(e.target.value))}
              disabled={params.systemType === 'solar'}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white disabled:opacity-40"
            />
          </div>
        </div>

        {/* Weather & Meteorological Conditions */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-5">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Sun className="w-4 h-4 text-amber-400" /> 2. Meteorological Conditions
          </h3>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Avg Solar Irradiance (W/m²)</label>
            <div className="flex items-center space-x-3">
              <input
                type="range"
                min={200}
                max={1200}
                value={params.avgSolarIrradiance}
                onChange={e => handleInputChange('avgSolarIrradiance', Number(e.target.value))}
                className="flex-1 accent-amber-500"
              />
              <span className="text-xs font-bold text-amber-400 w-16 text-right">{params.avgSolarIrradiance} W/m²</span>
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Avg Wind Speed (m/s)</label>
            <div className="flex items-center space-x-3">
              <input
                type="range"
                min={3}
                max={25}
                step={0.5}
                value={params.avgWindSpeed}
                onChange={e => handleInputChange('avgWindSpeed', Number(e.target.value))}
                className="flex-1 accent-sky-500"
              />
              <span className="text-xs font-bold text-sky-400 w-16 text-right">{params.avgWindSpeed} m/s</span>
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Ambient Temperature (°C)</label>
            <div className="flex items-center space-x-3">
              <input
                type="range"
                min={10}
                max={50}
                value={params.temperature}
                onChange={e => handleInputChange('temperature', Number(e.target.value))}
                className="flex-1 accent-rose-500"
              />
              <span className="text-xs font-bold text-rose-400 w-16 text-right">{params.temperature} °C</span>
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">System Efficiency (%)</label>
            <div className="flex items-center space-x-3">
              <input
                type="range"
                min={10}
                max={98}
                value={params.systemEfficiency}
                onChange={e => handleInputChange('systemEfficiency', Number(e.target.value))}
                className="flex-1 accent-indigo-500"
              />
              <span className="text-xs font-bold text-indigo-400 w-16 text-right">{params.systemEfficiency}%</span>
            </div>
          </div>
        </div>

        {/* Stochastic & Random Uncertainty Parameters */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-5">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Sliders className="w-4 h-4 text-sky-400" /> 3. Probabilistic &amp; Stochastic Noise
          </h3>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Random Generation Variability (%)</label>
            <div className="flex items-center space-x-3">
              <input
                type="range"
                min={0}
                max={50}
                value={params.randomVariability}
                onChange={e => handleInputChange('randomVariability', Number(e.target.value))}
                className="flex-1 accent-emerald-500"
              />
              <span className="text-xs font-bold text-emerald-400 w-12 text-right">{params.randomVariability}%</span>
            </div>
            <p className="text-[10px] text-slate-500 mt-1">Noise added to hourly power equations</p>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Equipment Failure Probability (%)</label>
            <div className="flex items-center space-x-3">
              <input
                type="range"
                min={0}
                max={10}
                step={0.5}
                value={params.equipmentFailureProb}
                onChange={e => handleInputChange('equipmentFailureProb', Number(e.target.value))}
                className="flex-1 accent-rose-500"
              />
              <span className="text-xs font-bold text-rose-400 w-12 text-right">{params.equipmentFailureProb}%</span>
            </div>
            <p className="text-[10px] text-slate-500 mt-1">Bernoulli trial for component outages</p>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Weather Uncertainty Scale (%)</label>
            <div className="flex items-center space-x-3">
              <input
                type="range"
                min={0}
                max={50}
                value={params.weatherVariability}
                onChange={e => handleInputChange('weatherVariability', Number(e.target.value))}
                className="flex-1 accent-amber-500"
              />
              <span className="text-xs font-bold text-amber-400 w-12 text-right">{params.weatherVariability}%</span>
            </div>
            <p className="text-[10px] text-slate-500 mt-1">Cloud cover and gustiness variance</p>
          </div>

          <div className="pt-2 border-t border-slate-800">
            <button
              onClick={onRunSimulation}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-emerald-950/40 flex items-center justify-center space-x-2 transition-all"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Apply &amp; Generate Dataset</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
