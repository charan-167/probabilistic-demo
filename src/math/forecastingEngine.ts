import type { DailySummaryPoint, ForecastPoint } from '../types';
import { calculateStdDev } from './statsEngine';

export function generateEnergyForecast(
  historicalDaily: DailySummaryPoint[],
  forecastDays: number = 14
): ForecastPoint[] {
  if (historicalDaily.length === 0) return [];

  const historicalValues = historicalDaily.map(d => d.totalKWh);
  const std = calculateStdDev(historicalValues, true);
  const n = historicalValues.length;

  const alpha = 0.3;
  const beta = 0.1;

  let level = historicalValues[0];
  let trend = (historicalValues[n - 1] - historicalValues[0]) / Math.max(1, n - 1);

  for (let i = 1; i < n; i++) {
    const prevLevel = level;
    level = alpha * historicalValues[i] + (1 - alpha) * (level + trend);
    trend = beta * (level - prevLevel) + (1 - beta) * trend;
  }

  const results: ForecastPoint[] = [];

  const startHistIdx = Math.max(0, n - 7);
  for (let i = startHistIdx; i < n; i++) {
    const d = historicalDaily[i];
    results.push({
      day: d.day,
      dateStr: `Day ${d.day}`,
      predictedKWh: d.totalKWh,
      lowerCI95: d.totalKWh,
      upperCI95: d.totalKWh,
      isHistorical: true,
      actualKWh: d.totalKWh,
    });
  }

  const lastDay = historicalDaily[n - 1].day;
  for (let h = 1; h <= forecastDays; h++) {
    const futureDayNum = lastDay + h;
    const seasonalFactor = 1 + 0.08 * Math.sin((futureDayNum * Math.PI) / 3.5);
    const pointForecast = Math.max(0, (level + h * trend) * seasonalFactor);

    const margin = 1.96 * std * Math.sqrt(1 + h * 0.08);
    const lowerCI95 = Math.max(0, pointForecast - margin);
    const upperCI95 = pointForecast + margin;

    results.push({
      day: futureDayNum,
      dateStr: `Day ${futureDayNum} (Forecast)`,
      predictedKWh: Number(pointForecast.toFixed(2)),
      lowerCI95: Number(lowerCI95.toFixed(2)),
      upperCI95: Number(upperCI95.toFixed(2)),
      isHistorical: false,
    });
  }

  return results;
}
