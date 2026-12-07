import type { CorrelationMatrix, LinearRegressionResult } from '../types';
import { calculateMean, calculateStdDev, calculateVariance } from './statsEngine';

export function calculateCovariance(x: number[], y: number[]): number {
  if (x.length !== y.length || x.length <= 1) return 0;
  const meanX = calculateMean(x);
  const meanY = calculateMean(y);
  let sum = 0;
  for (let i = 0; i < x.length; i++) {
    sum += (x[i] - meanX) * (y[i] - meanY);
  }
  return sum / (x.length - 1);
}

export function calculatePearsonCorrelation(x: number[], y: number[]): number {
  if (x.length !== y.length || x.length <= 1) return 0;
  const cov = calculateCovariance(x, y);
  const stdX = calculateStdDev(x, true);
  const stdY = calculateStdDev(y, true);
  if (stdX === 0 || stdY === 0) return 0;
  const r = cov / (stdX * stdY);
  return Math.max(-1, Math.min(1, r));
}

export function calculateCorrelationMatrix(
  datasets: { name: string; values: number[] }[]
): CorrelationMatrix {
  const variables = datasets.map(d => d.name);
  const matrix: number[][] = [];

  for (let i = 0; i < datasets.length; i++) {
    const row: number[] = [];
    for (let j = 0; j < datasets.length; j++) {
      if (i === j) {
        row.push(1.0);
      } else {
        const r = calculatePearsonCorrelation(datasets[i].values, datasets[j].values);
        row.push(Number(r.toFixed(3)));
      }
    }
    matrix.push(row);
  }

  return { variables, matrix };
}

export function calculateLinearRegression(
  x: number[],
  y: number[],
  xLabel: string = 'X',
  yLabel: string = 'Y'
): LinearRegressionResult {
  if (x.length !== y.length || x.length <= 1) {
    return {
      slope: 0,
      intercept: 0,
      r2: 0,
      pearsonR: 0,
      equation: `${yLabel} = 0 × ${xLabel} + 0`,
      points: [],
    };
  }

  const meanX = calculateMean(x);
  const meanY = calculateMean(y);
  const varX = calculateVariance(x, true);
  const covXY = calculateCovariance(x, y);

  const slope = varX !== 0 ? covXY / varX : 0;
  const intercept = meanY - slope * meanX;
  const pearsonR = calculatePearsonCorrelation(x, y);
  const r2 = Math.pow(pearsonR, 2);

  const points = x.map((xVal, i) => {
    const predictedY = slope * xVal + intercept;
    return {
      x: xVal,
      y: y[i],
      predictedY,
      residual: y[i] - predictedY,
    };
  });

  const sign = intercept >= 0 ? '+' : '-';
  const equation = `${yLabel} = ${slope.toFixed(4)} × ${xLabel} ${sign} ${Math.abs(intercept).toFixed(2)}`;

  return {
    slope,
    intercept,
    r2,
    pearsonR,
    equation,
    points,
  };
}

export function interpretCorrelation(r: number): {
  strength: string;
  type: string;
  description: string;
} {
  const absR = Math.abs(r);
  let strength = 'No';
  if (absR >= 0.8) strength = 'Very Strong';
  else if (absR >= 0.6) strength = 'Strong';
  else if (absR >= 0.4) strength = 'Moderate';
  else if (absR >= 0.2) strength = 'Weak';

  const type = r > 0 ? 'Positive' : r < 0 ? 'Negative' : 'No Correlation';

  let description = 'Variables change independently.';
  if (r > 0) {
    description = `As one variable increases, the other tends to increase proportionally (r = ${r.toFixed(3)}).`;
  } else if (r < 0) {
    description = `As one variable increases, the other tends to decrease inversely (r = ${r.toFixed(3)}).`;
  }

  return { strength, type, description };
}
