import type { HourlyDataPoint, PerformanceMetrics } from '../types';
import { calculateStatisticalSummary } from './statsEngine';

export function calculatePerformanceMetrics(
  data: HourlyDataPoint[],
  installedCapacityKW: number,
  systemEfficiency: number
): PerformanceMetrics {
  if (data.length === 0) {
    return {
      capacityFactor: 0,
      systemEfficiency: 0,
      performanceRatio: 0,
      availability: 0,
      reliability: 0,
      energyVariabilityIndex: 0,
      stabilityClassification: 'Highly Volatile',
      totalEnergyGeneratedKWh: 0,
      avgDailyGenerationKWh: 0,
      peakGenerationKW: 0,
      estimatedEnergyLossKWh: 0,
    };
  }

  const totals = data.map(d => d.totalGeneration);
  const stats = calculateStatisticalSummary(totals);
  const totalHours = data.length;
  const daysCount = Math.max(1, totalHours / 24);

  const totalEnergyGeneratedKWh = totals.reduce((a, b) => a + b, 0);
  const maxPossibleEnergyKWh = installedCapacityKW * totalHours;

  // 1. Capacity Factor (%)
  const capacityFactor = maxPossibleEnergyKWh > 0
    ? (totalEnergyGeneratedKWh / maxPossibleEnergyKWh) * 100
    : 0;

  // 2. System Efficiency (%)
  const actualEfficiency = systemEfficiency;

  // 3. Performance Ratio (%) -> Actual energy vs Theoretical expected energy under clean conditions
  const theoreticalEnergyKWh = data.reduce((acc, d) => {
    const expSolar = (d.solarIrradiance / 1000) * (installedCapacityKW * 0.5);
    const expWind = (d.windSpeed / 12) * (installedCapacityKW * 0.5);
    return acc + Math.max(0, expSolar + expWind);
  }, 0);

  const performanceRatio = theoreticalEnergyKWh > 0
    ? Math.min(100, Math.max(40, (totalEnergyGeneratedKWh / theoreticalEnergyKWh) * 100))
    : 80.0;

  // 4. Availability (%)
  const operationalHours = data.filter(d => d.systemStatus !== 'Failed').length;
  const availability = (operationalHours / totalHours) * 100;

  // 5. Reliability (%)
  const failureCount = data.filter(d => d.systemStatus === 'Failed').length;
  const failureRateLambda = failureCount / totalHours;
  const reliability = Math.exp(-failureRateLambda * 24) * 100;

  // 6. Energy Variability Index & Stability Classification
  const cv = stats.coeffOfVariation;
  let stabilityClassification: PerformanceMetrics['stabilityClassification'] = 'Highly Stable';
  if (cv > 65) stabilityClassification = 'Highly Volatile';
  else if (cv > 45) stabilityClassification = 'Volatile';
  else if (cv > 25) stabilityClassification = 'Moderately Stable';

  const avgDailyGenerationKWh = totalEnergyGeneratedKWh / daysCount;
  const peakGenerationKW = Math.max(...totals);

  const expectedOptimalEnergy = totalEnergyGeneratedKWh / (performanceRatio / 100);
  const estimatedEnergyLossKWh = Math.max(0, expectedOptimalEnergy - totalEnergyGeneratedKWh);

  return {
    capacityFactor: Math.min(100, Math.max(0, capacityFactor)),
    systemEfficiency: actualEfficiency,
    performanceRatio: Math.min(100, Math.max(0, performanceRatio)),
    availability: Math.min(100, Math.max(0, availability)),
    reliability: Math.min(100, Math.max(0, reliability)),
    energyVariabilityIndex: cv,
    stabilityClassification,
    totalEnergyGeneratedKWh,
    avgDailyGenerationKWh,
    peakGenerationKW,
    estimatedEnergyLossKWh,
  };
}
