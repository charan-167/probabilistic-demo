import type { EnergySystemType, PerformanceMetrics, StatisticalSummary, SystemComparisonResult } from '../types';

export function evaluateSystemComparison(
  solar: PerformanceMetrics & StatisticalSummary,
  wind: PerformanceMetrics & StatisticalSummary,
  hybrid: PerformanceMetrics & StatisticalSummary
): SystemComparisonResult {
  const systems: Record<EnergySystemType, PerformanceMetrics & StatisticalSummary> = {
    solar,
    wind,
    hybrid,
  };

  const keys: EnergySystemType[] = ['solar', 'wind', 'hybrid'];

  let highestOutputKey = keys[0];
  let mostReliableKey = keys[0];
  let mostStableKey = keys[0];
  let lowestRiskKey = keys[0];

  for (const k of keys) {
    if (systems[k].totalEnergyGeneratedKWh > systems[highestOutputKey].totalEnergyGeneratedKWh) {
      highestOutputKey = k;
    }
    if (systems[k].reliability > systems[mostReliableKey].reliability) {
      mostReliableKey = k;
    }
    if (systems[k].coeffOfVariation < systems[mostStableKey].coeffOfVariation) {
      mostStableKey = k;
    }
    if (systems[k].energyVariabilityIndex < systems[lowestRiskKey].energyVariabilityIndex) {
      lowestRiskKey = k;
    }
  }

  const scores: Record<EnergySystemType, number> = {
    solar: 0,
    wind: 0,
    hybrid: 0,
  };

  for (const k of keys) {
    const s = systems[k];
    const outputScore = Math.min(100, (s.totalEnergyGeneratedKWh / Math.max(1, systems[highestOutputKey].totalEnergyGeneratedKWh)) * 100);
    const cfScore = Math.min(100, s.capacityFactor * 2.5);
    const relScore = s.reliability;
    const availScore = s.availability;
    const stabilityScore = Math.max(0, 100 - s.coeffOfVariation);

    scores[k] = Math.round(
      outputScore * 0.25 +
      cfScore * 0.20 +
      relScore * 0.20 +
      availScore * 0.15 +
      stabilityScore * 0.20
    );
  }

  let bestOverallKey = keys[0];
  for (const k of keys) {
    if (scores[k] > scores[bestOverallKey]) {
      bestOverallKey = k;
    }
  }

  return {
    solar,
    wind,
    hybrid,
    winningSystem: {
      bestOverall: bestOverallKey,
      mostReliable: mostReliableKey,
      highestOutput: highestOutputKey,
      lowestRisk: lowestRiskKey,
      mostStable: mostStableKey,
    },
    scores,
  };
}
