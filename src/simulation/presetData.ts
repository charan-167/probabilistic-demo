import type { SimulationParams } from '../types';

export interface PresetConfig {
  id: string;
  name: string;
  description: string;
  params: SimulationParams;
}

export const PRESET_CONFIGS: PresetConfig[] = [
  {
    id: 'default_hybrid',
    name: 'Optimal Hybrid Solar-Wind (Recommended)',
    description: 'Balanced 30-day simulation of a 250 kW solar and 250 kW wind farm operating under standard meteorological conditions.',
    params: {
      systemType: 'hybrid',
      days: 30,
      avgSolarIrradiance: 650, // W/m^2
      avgWindSpeed: 8.5, // m/s
      temperature: 28, // °C
      panelCapacity: 250, // kW
      turbineCapacity: 250, // kW
      systemEfficiency: 82, // %
      randomVariability: 15, // %
      equipmentFailureProb: 2, // %
      weatherVariability: 18, // %
    },
  },
  {
    id: 'sunny_summer',
    name: 'High Irradiance Solar Farm',
    description: '30-day high solar radiation environment with high ambient temperatures and minimal cloud attenuation.',
    params: {
      systemType: 'solar',
      days: 30,
      avgSolarIrradiance: 850,
      avgWindSpeed: 4.2,
      temperature: 36,
      panelCapacity: 400,
      turbineCapacity: 100,
      systemEfficiency: 88,
      randomVariability: 10,
      equipmentFailureProb: 1,
      weatherVariability: 12,
    },
  },
  {
    id: 'stormy_wind',
    name: 'Coastal Wind Farm (High Velocity)',
    description: 'High wind velocity coastal zone with gustiness, frequent power fluctuations, and occasional turbine cut-outs.',
    params: {
      systemType: 'wind',
      days: 30,
      avgSolarIrradiance: 400,
      avgWindSpeed: 14.5,
      temperature: 18,
      panelCapacity: 100,
      turbineCapacity: 500,
      systemEfficiency: 85,
      randomVariability: 32,
      equipmentFailureProb: 4,
      weatherVariability: 35,
    },
  },
  {
    id: 'academic_capstone_demo',
    name: 'Academic Capstone Evaluation Preset',
    description: 'Specially calibrated 60-day dataset designed to highlight Weibull distribution fitting, regression R², and Monte Carlo confidence intervals.',
    params: {
      systemType: 'hybrid',
      days: 60,
      avgSolarIrradiance: 700,
      avgWindSpeed: 9.8,
      temperature: 24,
      panelCapacity: 300,
      turbineCapacity: 300,
      systemEfficiency: 85,
      randomVariability: 20,
      equipmentFailureProb: 2.5,
      weatherVariability: 22,
    },
  },
];
