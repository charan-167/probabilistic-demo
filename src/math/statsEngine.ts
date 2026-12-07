import type { StatisticalSummary } from '../types';

export function calculateMean(data: number[]): number {
  if (data.length === 0) return 0;
  const sum = data.reduce((acc, val) => acc + val, 0);
  return sum / data.length;
}

export function calculateMedian(data: number[]): number {
  if (data.length === 0) return 0;
  const sorted = [...data].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 !== 0
    ? sorted[mid]
    : (sorted[mid - 1] + sorted[mid]) / 2;
}

export function calculateMode(data: number[]): number {
  if (data.length === 0) return 0;
  const rounded = data.map(v => Math.round(v * 10) / 10);
  const frequency: Record<number, number> = {};
  let maxFreq = 0;
  let modeVal = rounded[0];

  for (const val of rounded) {
    frequency[val] = (frequency[val] || 0) + 1;
    if (frequency[val] > maxFreq) {
      maxFreq = frequency[val];
      modeVal = val;
    }
  }

  return modeVal;
}

export function calculatePercentile(data: number[], p: number): number {
  if (data.length === 0) return 0;
  const sorted = [...data].sort((a, b) => a - b);
  const index = (p / 100) * (sorted.length - 1);
  const lower = Math.floor(index);
  const upper = Math.ceil(index);
  const weight = index - lower;

  if (upper >= sorted.length) return sorted[sorted.length - 1];
  return sorted[lower] * (1 - weight) + sorted[upper] * weight;
}

export function calculateVariance(data: number[], isSample: boolean = true): number {
  if (data.length <= 1) return 0;
  const mean = calculateMean(data);
  const squaredDiffsSum = data.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0);
  const divisor = isSample ? data.length - 1 : data.length;
  return squaredDiffsSum / divisor;
}

export function calculateStdDev(data: number[], isSample: boolean = true): number {
  return Math.sqrt(calculateVariance(data, isSample));
}

export function calculateSkewness(data: number[]): number {
  if (data.length < 3) return 0;
  const mean = calculateMean(data);
  const std = calculateStdDev(data, true);
  if (std === 0) return 0;
  const n = data.length;
  const cubedSum = data.reduce((acc, val) => acc + Math.pow((val - mean) / std, 3), 0);
  return (n / ((n - 1) * (n - 2))) * cubedSum;
}

export function calculateKurtosis(data: number[]): number {
  if (data.length < 4) return 0;
  const mean = calculateMean(data);
  const std = calculateStdDev(data, true);
  if (std === 0) return 0;
  const n = data.length;
  const fourthPowerSum = data.reduce((acc, val) => acc + Math.pow((val - mean) / std, 4), 0);
  const factor = (n * (n + 1)) / ((n - 1) * (n - 2) * (n - 3));
  const term2 = (3 * Math.pow(n - 1, 2)) / ((n - 2) * (n - 3));
  return factor * fourthPowerSum - term2;
}

export function calculateStatisticalSummary(data: number[]): StatisticalSummary {
  if (data.length === 0) {
    return {
      count: 0, mean: 0, median: 0, mode: 0, variance: 0, sampleVariance: 0,
      stdDev: 0, sampleStdDev: 0, coeffOfVariation: 0, min: 0, max: 0, range: 0,
      iqr: 0, p25: 0, p50: 0, p75: 0, p90: 0, p95: 0, skewness: 0, kurtosis: 0,
    };
  }

  const sorted = [...data].sort((a, b) => a - b);
  const count = sorted.length;
  const mean = calculateMean(sorted);
  const median = calculateMedian(sorted);
  const mode = calculateMode(sorted);
  const popVar = calculateVariance(sorted, false);
  const sampVar = calculateVariance(sorted, true);
  const popStd = Math.sqrt(popVar);
  const sampStd = Math.sqrt(sampVar);
  const min = sorted[0];
  const max = sorted[count - 1];
  const range = max - min;

  const p25 = calculatePercentile(sorted, 25);
  const p50 = calculatePercentile(sorted, 50);
  const p75 = calculatePercentile(sorted, 75);
  const p90 = calculatePercentile(sorted, 90);
  const p95 = calculatePercentile(sorted, 95);
  const iqr = p75 - p25;
  const coeffOfVariation = mean !== 0 ? (sampStd / mean) * 100 : 0;
  const skewness = calculateSkewness(sorted);
  const kurtosis = calculateKurtosis(sorted);

  return {
    count,
    mean,
    median,
    mode,
    variance: popVar,
    sampleVariance: sampVar,
    stdDev: popStd,
    sampleStdDev: sampStd,
    coeffOfVariation,
    min,
    max,
    range,
    iqr,
    p25,
    p50,
    p75,
    p90,
    p95,
    skewness,
    kurtosis,
  };
}
