import type { DistributionFit } from '../types';
import { calculateMean, calculateStdDev } from './statsEngine';

function erf(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const absX = Math.abs(x);
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const p = 0.3275911;

  const t = 1.0 / (1.0 + p * absX);
  const y = 1.0 - (((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t) * Math.exp(-absX * absX);
  return sign * y;
}

export function normalPDF(x: number, mean: number, stdDev: number): number {
  if (stdDev <= 0) return 0;
  const exponent = -0.5 * Math.pow((x - mean) / stdDev, 2);
  return (1 / (stdDev * Math.sqrt(2 * Math.PI))) * Math.exp(exponent);
}

export function normalCDF(x: number, mean: number, stdDev: number): number {
  if (stdDev <= 0) return x >= mean ? 1 : 0;
  return 0.5 * (1 + erf((x - mean) / (stdDev * Math.sqrt(2))));
}

export function weibullPDF(x: number, k: number, c: number): number {
  if (x <= 0 || k <= 0 || c <= 0) return 0;
  return (k / c) * Math.pow(x / c, k - 1) * Math.exp(-Math.pow(x / c, k));
}

export function weibullCDF(x: number, k: number, c: number): number {
  if (x <= 0) return 0;
  if (k <= 0 || c <= 0) return 0;
  return 1 - Math.exp(-Math.pow(x / c, k));
}

export function factorial(n: number): number {
  if (n <= 1) return 1;
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
}

export function combinations(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  if (k === 0 || k === n) return 1;
  let res = 1;
  for (let i = 1; i <= k; i++) {
    res = (res * (n - i + 1)) / i;
  }
  return res;
}

export function binomialPDF(k: number, n: number, p: number): number {
  if (k < 0 || k > n || p < 0 || p > 1) return 0;
  return combinations(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k);
}

export function poissonPDF(k: number, lambda: number): number {
  if (k < 0 || lambda <= 0) return 0;
  return (Math.pow(lambda, k) * Math.exp(-lambda)) / factorial(k);
}

export function fitWeibullParameters(data: number[]): { k: number; c: number } {
  const validData = data.filter(v => v > 0);
  if (validData.length === 0) return { k: 2.0, c: 10.0 };

  const mean = calculateMean(validData);
  const std = calculateStdDev(validData);

  if (std === 0 || mean === 0) return { k: 2.0, c: mean || 10.0 };

  const kEst = Math.pow(std / mean, -1.086);
  const cEst = mean / (0.8862 + 0.1138 * Math.pow(kEst, -1));

  return {
    k: Math.max(0.5, Math.min(10.0, kEst)),
    c: Math.max(0.1, cEst),
  };
}

export function calculateThresholdProbability(
  data: number[],
  threshold: number,
  condition: 'greater' | 'less' | 'equal' = 'greater'
): {
  probability: number;
  percentage: number;
  matchingCount: number;
  totalCount: number;
  explanation: string;
} {
  if (data.length === 0) {
    return { probability: 0, percentage: 0, matchingCount: 0, totalCount: 0, explanation: 'Empty dataset.' };
  }

  let count = 0;
  if (condition === 'greater') {
    count = data.filter(v => v > threshold).length;
  } else if (condition === 'less') {
    count = data.filter(v => v < threshold).length;
  } else {
    count = data.filter(v => Math.abs(v - threshold) < 0.01).length;
  }

  const prob = count / data.length;
  const pct = prob * 100;
  const condSymbol = condition === 'greater' ? '>' : condition === 'less' ? '<' : '=';

  return {
    probability: prob,
    percentage: pct,
    matchingCount: count,
    totalCount: data.length,
    explanation: `Out of ${data.length} observations, ${count} satisfy X ${condSymbol} ${threshold.toFixed(2)} kWh. Empirical P(X ${condSymbol} ${threshold.toFixed(2)}) = ${count}/${data.length} = ${pct.toFixed(2)}%.`,
  };
}

export function calculateExpectedValue(data: number[], numBins: number = 10): {
  expectedValue: number;
  bins: { binCenter: number; probability: number; contribution: number; count: number }[];
  explanation: string;
} {
  if (data.length === 0) {
    return { expectedValue: 0, bins: [], explanation: 'No data available for Expected Value calculation.' };
  }

  const min = Math.min(...data);
  const max = Math.max(...data);
  if (min === max) {
    return {
      expectedValue: min,
      bins: [{ binCenter: min, probability: 1, contribution: min, count: data.length }],
      explanation: `All values are constant (${min.toFixed(2)}). Expected value E(X) = ${min.toFixed(2)}.`,
    };
  }

  const binWidth = (max - min) / numBins;
  const bins: { binCenter: number; probability: number; contribution: number; count: number }[] = [];
  let expectedValue = 0;

  for (let i = 0; i < numBins; i++) {
    const binStart = min + i * binWidth;
    const binEnd = i === numBins - 1 ? max + 0.0001 : min + (i + 1) * binWidth;
    const binCenter = (binStart + (i === numBins - 1 ? max : binEnd)) / 2;
    const count = data.filter(v => v >= binStart && v < binEnd).length;
    const prob = count / data.length;
    const contribution = binCenter * prob;

    expectedValue += contribution;
    bins.push({ binCenter, probability: prob, contribution, count });
  }

  const explanation = `Calculated E(X) = ∑ x · P(x) across ${numBins} probability density bins. Expected average energy output is ${expectedValue.toFixed(2)} kWh per observation period.`;

  return { expectedValue, bins, explanation };
}

export function fitDistributions(data: number[]): Record<string, DistributionFit> {
  const mean = calculateMean(data);
  const std = calculateStdDev(data);
  const min = Math.min(...data, 0);
  const max = Math.max(...data, 100);
  const range = max - min || 1;
  const step = range / 50;

  // 1. Normal Distribution
  const normalPoints = [];
  for (let x = min; x <= max; x += step) {
    const empiricalCount = data.filter(v => Math.abs(v - x) <= step / 2).length;
    const empiricalPdf = empiricalCount / (data.length * step);
    const theoreticalPdf = normalPDF(x, mean, std);
    const cdf = normalCDF(x, mean, std);
    normalPoints.push({ x, empiricalPdf, theoreticalPdf, cdf });
  }

  const normalFit: DistributionFit = {
    type: 'normal',
    name: 'Normal (Gaussian) Distribution',
    formula: 'f(x) = \\frac{1}{\\sigma \\sqrt{2\\pi}} e^{-\\frac{1}{2}\\left(\\frac{x-\\mu}{\\sigma}\\right)^2}',
    params: { mean, stdDev: std },
    points: normalPoints,
    interpretation: `Models natural continuous variations around the mean energy output μ = ${mean.toFixed(2)} with standard deviation σ = ${std.toFixed(2)}.`,
  };

  // 2. Weibull Distribution (Wind & Irradiance)
  const { k, c } = fitWeibullParameters(data);
  const weibullPoints = [];
  for (let x = Math.max(0.1, min); x <= max; x += step) {
    const empiricalCount = data.filter(v => Math.abs(v - x) <= step / 2).length;
    const empiricalPdf = empiricalCount / (data.length * step);
    const theoreticalPdf = weibullPDF(x, k, c);
    const cdf = weibullCDF(x, k, c);
    weibullPoints.push({ x, empiricalPdf, theoreticalPdf, cdf });
  }

  const weibullFit: DistributionFit = {
    type: 'weibull',
    name: 'Weibull Distribution',
    formula: 'f(x; k, c) = \\left(\\frac{k}{c}\\right) \\left(\\frac{x}{c}\\right)^{k-1} e^{-(x/c)^k}',
    params: { shapeK: k, scaleC: c },
    points: weibullPoints,
    interpretation: `Ideal for asymmetric wind speed and solar irradiance distributions. Shape factor k = ${k.toFixed(2)}, scale factor c = ${c.toFixed(2)}.`,
  };

  // 3. Binomial Distribution
  const nDays = Math.min(30, data.length);
  const successProb = calculateThresholdProbability(data, mean, 'greater').probability;
  const binomialPoints = [];
  for (let kVal = 0; kVal <= nDays; kVal++) {
    const theoreticalPdf = binomialPDF(kVal, nDays, successProb);
    binomialPoints.push({ x: kVal, empiricalPdf: 0, theoreticalPdf, cdf: 0 });
  }

  const binomialFit: DistributionFit = {
    type: 'binomial',
    name: 'Binomial Distribution',
    formula: 'P(X = k) = \\binom{n}{k} p^k (1-p)^{n-k}',
    params: { n: nDays, p: successProb },
    points: binomialPoints,
    interpretation: `Models the probability of obtaining k successful operating days (> ${mean.toFixed(2)} kWh) out of n = ${nDays} days with success probability p = ${successProb.toFixed(2)}.`,
  };

  // 4. Poisson Distribution
  const lambda = Math.max(0.5, (1 - successProb) * 10);
  const poissonPoints = [];
  for (let kVal = 0; kVal <= 15; kVal++) {
    const theoreticalPdf = poissonPDF(kVal, lambda);
    poissonPoints.push({ x: kVal, empiricalPdf: 0, theoreticalPdf, cdf: 0 });
  }

  const poissonFit: DistributionFit = {
    type: 'poisson',
    name: 'Poisson Distribution',
    formula: 'P(X = k) = \\frac{\\lambda^k e^{-\\lambda}}{k!}',
    params: { lambda },
    points: poissonPoints,
    interpretation: `Models rare events such as equipment failures or extreme cloudy days occurring at average rate λ = ${lambda.toFixed(2)} events per evaluation period.`,
  };

  return {
    normal: normalFit,
    weibull: weibullFit,
    binomial: binomialFit,
    poisson: poissonFit,
  };
}
