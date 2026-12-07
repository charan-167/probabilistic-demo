import type { MonteCarloConfig, MonteCarloResults } from '../types';
import { calculateMean, calculatePercentile, calculateStdDev } from './statsEngine';

function randomNormal(mean: number = 0, stdDev: number = 1): number {
  let u = 0, v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  const z = Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
  return mean + z * stdDev;
}

export function runMonteCarloSimulation(
  config: MonteCarloConfig,
  onProgress?: (progressPct: number) => void
): MonteCarloResults {
  const {
    iterations,
    meanEnergy,
    stdDevEnergy,
    failureProb,
    weatherUncertainty,
    targetEnergyThreshold,
  } = config;

  const samples: number[] = new Array(iterations);
  const failureRate = failureProb / 100;
  const weatherScale = 1 + (weatherUncertainty / 100);

  const chunkSize = Math.max(100, Math.floor(iterations / 10));

  for (let i = 0; i < iterations; i++) {
    const isFailed = Math.random() < failureRate;
    if (isFailed) {
      samples[i] = Math.max(0, meanEnergy * 0.1 * Math.random());
      continue;
    }

    const randomNoise = randomNormal(0, stdDevEnergy * weatherScale);
    const simulatedVal = meanEnergy + randomNoise;

    samples[i] = Math.max(0, simulatedVal);

    if (onProgress && i % chunkSize === 0) {
      onProgress((i / iterations) * 100);
    }
  }

  if (onProgress) onProgress(100);

  samples.sort((a, b) => a - b);
  const mean = calculateMean(samples);
  const stdDev = calculateStdDev(samples, true);
  const min = samples[0];
  const max = samples[iterations - 1];

  const p10 = calculatePercentile(samples, 10);
  const p50 = calculatePercentile(samples, 50);
  const p90 = calculatePercentile(samples, 90);

  const se = stdDev / Math.sqrt(iterations);
  const ci90: [number, number] = [mean - 1.645 * se, mean + 1.645 * se];
  const ci95: [number, number] = [mean - 1.96 * se, mean + 1.96 * se];
  const ci99: [number, number] = [mean - 2.576 * se, mean + 2.576 * se];

  const achievedTargetCount = samples.filter(v => v >= targetEnergyThreshold).length;
  const probAchievingTarget = (achievedTargetCount / iterations) * 100;

  const lowGenThreshold = meanEnergy * 0.6;
  const downsideCount = samples.filter(v => v < lowGenThreshold).length;
  const downsideRiskProb = (downsideCount / iterations) * 100;

  const numBins = 20;
  const binWidth = (max - min) / numBins || 1;
  const histogram: MonteCarloResults['histogram'] = [];

  for (let b = 0; b < numBins; b++) {
    const binStart = min + b * binWidth;
    const binEnd = b === numBins - 1 ? max + 0.0001 : min + (b + 1) * binWidth;
    const count = samples.filter(v => v >= binStart && v < binEnd).length;
    const frequency = (count / iterations) * 100;
    histogram.push({
      binStart: Number(binStart.toFixed(1)),
      binEnd: Number(binEnd.toFixed(1)),
      count,
      frequency: Number(frequency.toFixed(2)),
    });
  }

  const step = Math.max(1, Math.floor(iterations / 100));
  const rawSamplesPreview = samples.filter((_, idx) => idx % step === 0).slice(0, 100);

  return {
    iterations,
    mean,
    stdDev,
    min,
    max,
    p10,
    p50,
    p90,
    ci90,
    ci95,
    ci99,
    probAchievingTarget,
    downsideRiskProb,
    histogram,
    rawSamplesPreview,
  };
}
