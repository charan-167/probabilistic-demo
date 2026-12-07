export type EnergySystemType = 'solar' | 'wind' | 'hybrid';

export interface SimulationParams {
  systemType: EnergySystemType;
  days: number;
  avgSolarIrradiance: number; // W/m^2 (e.g. 200 - 1000)
  avgWindSpeed: number; // m/s (e.g. 3 - 25)
  temperature: number; // Celsius (e.g. 15 - 45)
  panelCapacity: number; // kW (e.g. 50 - 500)
  turbineCapacity: number; // kW (e.g. 50 - 500)
  systemEfficiency: number; // % (e.g. 15 - 90)
  randomVariability: number; // % (0 - 50)
  equipmentFailureProb: number; // % (0 - 10)
  weatherVariability: number; // % (0 - 50)
  seed?: number;
}

export interface HourlyDataPoint {
  id: string;
  timestamp: string;
  day: number;
  hour: number;
  solarIrradiance: number; // W/m^2
  windSpeed: number; // m/s
  temperature: number; // °C
  solarGeneration: number; // kWh
  windGeneration: number; // kWh
  totalGeneration: number; // kWh
  efficiency: number; // %
  systemStatus: 'Operational' | 'Degraded' | 'Failed';
  weatherCondition: 'Clear' | 'Partly Cloudy' | 'Overcast' | 'Stormy' | 'High Wind';
  demandKWh: number; // kWh demand for threshold comparison
}

export interface DailySummaryPoint {
  day: number;
  dateStr: string;
  solarKWh: number;
  windKWh: number;
  totalKWh: number;
  avgIrradiance: number;
  avgWindSpeed: number;
  avgTemp: number;
  peakPowerkW: number;
  capacityFactor: number;
  efficiency: number;
  availability: number;
  status: 'Normal' | 'Low Energy' | 'Peak Output' | 'Maintenance';
}

export interface StatisticalSummary {
  count: number;
  mean: number;
  median: number;
  mode: number;
  variance: number;
  sampleVariance: number;
  stdDev: number;
  sampleStdDev: number;
  coeffOfVariation: number; // %
  min: number;
  max: number;
  range: number;
  iqr: number;
  p25: number;
  p50: number;
  p75: number;
  p90: number;
  p95: number;
  skewness: number;
  kurtosis: number;
}

export interface CorrelationMatrix {
  variables: string[];
  matrix: number[][];
}

export interface LinearRegressionResult {
  slope: number;
  intercept: number;
  r2: number;
  pearsonR: number;
  equation: string;
  points: { x: number; y: number; predictedY: number; residual: number }[];
}

export interface DistributionFit {
  type: 'normal' | 'weibull' | 'binomial' | 'poisson';
  name: string;
  formula: string;
  params: Record<string, number>;
  points: { x: number; empiricalPdf: number; theoreticalPdf: number; cdf: number }[];
  interpretation: string;
}

export interface PerformanceMetrics {
  capacityFactor: number; // %
  systemEfficiency: number; // %
  performanceRatio: number; // %
  availability: number; // %
  reliability: number; // % (0-100)
  energyVariabilityIndex: number;
  stabilityClassification: 'Highly Stable' | 'Moderately Stable' | 'Volatile' | 'Highly Volatile';
  totalEnergyGeneratedKWh: number;
  avgDailyGenerationKWh: number;
  peakGenerationKW: number;
  estimatedEnergyLossKWh: number;
}

export interface SystemComparisonResult {
  solar: PerformanceMetrics & StatisticalSummary;
  wind: PerformanceMetrics & StatisticalSummary;
  hybrid: PerformanceMetrics & StatisticalSummary;
  winningSystem: {
    bestOverall: EnergySystemType;
    mostReliable: EnergySystemType;
    highestOutput: EnergySystemType;
    lowestRisk: EnergySystemType;
    mostStable: EnergySystemType;
  };
  scores: Record<EnergySystemType, number>;
}

export interface MonteCarloConfig {
  iterations: number; // 1000, 5000, 10000, 50000
  meanEnergy: number;
  stdDevEnergy: number;
  failureProb: number; // %
  weatherUncertainty: number; // %
  targetEnergyThreshold: number; // kWh
}

export interface MonteCarloResults {
  iterations: number;
  mean: number;
  stdDev: number;
  min: number;
  max: number;
  p10: number;
  p50: number;
  p90: number;
  ci90: [number, number];
  ci95: [number, number];
  ci99: [number, number];
  probAchievingTarget: number; // %
  downsideRiskProb: number; // %
  histogram: { binStart: number; binEnd: number; count: number; frequency: number }[];
  rawSamplesPreview: number[];
}

export interface ForecastPoint {
  day: number;
  dateStr: string;
  predictedKWh: number;
  lowerCI95: number;
  upperCI95: number;
  isHistorical: boolean;
  actualKWh?: number;
}

export interface RiskEvaluation {
  compositeScore: number; // 0 - 100
  riskCategory: 'Low Risk' | 'Moderate Risk' | 'High Risk' | 'Critical Risk';
  lowGenerationRisk: number; // 0 - 100
  equipmentFailureRisk: number; // 0 - 100
  weatherUncertaintyRisk: number; // 0 - 100
  energyDeficitRisk: number; // 0 - 100
  highVariabilityRisk: number; // 0 - 100
  recommendations: string[];
}

export interface MathConceptExplanation {
  title: string;
  definition: string;
  formula: string;
  explanation: string;
  renewableApplication: string;
  exampleCalculation?: string;
}
