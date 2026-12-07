import type { PerformanceMetrics, RiskEvaluation, StatisticalSummary } from '../types';

export function evaluateSystemRisk(
  stats: StatisticalSummary,
  perf: PerformanceMetrics,
  equipmentFailureProb: number,
  weatherVariability: number
): RiskEvaluation {
  // 1. Low Generation Risk: Based on probability of generation falling below 50% of mean
  const cv = stats.coeffOfVariation;
  const lowGenerationRisk = Math.min(100, Math.max(0, cv * 0.9 + (stats.skewness < 0 ? 15 : 0)));

  // 2. Equipment Failure Risk: Direct function of failure prob & reliability
  const equipmentFailureRisk = Math.min(100, Math.max(0, (100 - perf.reliability) * 0.7 + equipmentFailureProb * 4));

  // 3. Weather Uncertainty Risk: Based on weather variability input & dispersion
  const weatherUncertaintyRisk = Math.min(100, Math.max(0, weatherVariability * 1.5 + (stats.range / (stats.mean || 1)) * 10));

  // 4. Energy Deficit Risk: Tail risk (P25 vs Mean)
  const p25DeficitRatio = stats.mean > 0 ? (stats.mean - stats.p25) / stats.mean : 0.5;
  const energyDeficitRisk = Math.min(100, Math.max(0, p25DeficitRatio * 120));

  // 5. High Variability Risk: Coeff of variation
  const highVariabilityRisk = Math.min(100, cv);

  // Composite Risk Score (Weighted Average)
  const compositeScore = Math.round(
    lowGenerationRisk * 0.25 +
    equipmentFailureRisk * 0.20 +
    weatherUncertaintyRisk * 0.20 +
    energyDeficitRisk * 0.20 +
    highVariabilityRisk * 0.15
  );

  let riskCategory: RiskEvaluation['riskCategory'] = 'Low Risk';
  if (compositeScore >= 75) riskCategory = 'Critical Risk';
  else if (compositeScore >= 50) riskCategory = 'High Risk';
  else if (compositeScore >= 30) riskCategory = 'Moderate Risk';

  const recommendations: string[] = [];
  if (highVariabilityRisk > 40) {
    recommendations.push('Implement energy storage (battery/hydro) to buffer output variability.');
  }
  if (equipmentFailureRisk > 35) {
    recommendations.push('Increase preventative maintenance cycles to mitigate failure outage risks.');
  }
  if (weatherUncertaintyRisk > 40) {
    recommendations.push('Integrate complementary wind/solar hybrid components to offset weather shifts.');
  }
  if (energyDeficitRisk > 45) {
    recommendations.push('Maintain grid interconnect backup capacity to cover low-generation days.');
  }

  if (recommendations.length === 0) {
    recommendations.push('System shows robust operational stability with minimal risk factors.');
  }

  return {
    compositeScore,
    riskCategory,
    lowGenerationRisk: Math.round(lowGenerationRisk),
    equipmentFailureRisk: Math.round(equipmentFailureRisk),
    weatherUncertaintyRisk: Math.round(weatherUncertaintyRisk),
    energyDeficitRisk: Math.round(energyDeficitRisk),
    highVariabilityRisk: Math.round(highVariabilityRisk),
    recommendations,
  };
}
