import type { DailySummaryPoint, HourlyDataPoint, SimulationParams } from '../types';

export function generateSimulationDataset(params: SimulationParams): {
  hourlyData: HourlyDataPoint[];
  dailySummaries: DailySummaryPoint[];
} {
  const {
    systemType,
    days,
    avgSolarIrradiance,
    avgWindSpeed,
    temperature,
    panelCapacity,
    turbineCapacity,
    systemEfficiency,
    randomVariability,
    equipmentFailureProb,
    weatherVariability,
  } = params;

  const totalHours = days * 24;
  const hourlyData: HourlyDataPoint[] = [];

  const failureRate = equipmentFailureProb / 100;
  const randScale = randomVariability / 100;
  const weatherScale = weatherVariability / 100;

  let currentSystemStatus: HourlyDataPoint['systemStatus'] = 'Operational';
  let maintenanceCooldown = 0;

  for (let h = 0; h < totalHours; h++) {
    const dayNum = Math.floor(h / 24) + 1;
    const hourOfDay = h % 24;

    // Determine stochastic weather for the day/hour
    const dayWeatherSeed = Math.sin(dayNum * 12.9898 + h * 78.233) * 43758.5453;
    const weatherNoise = (Math.abs(dayWeatherSeed) % 1) - 0.5;

    let weatherCondition: HourlyDataPoint['weatherCondition'] = 'Clear';
    let cloudCover = 0; // 0 = clear, 1 = dark clouds

    if (weatherNoise > 0.35) {
      weatherCondition = 'Overcast';
      cloudCover = 0.7;
    } else if (weatherNoise > 0.15) {
      weatherCondition = 'Partly Cloudy';
      cloudCover = 0.35;
    } else if (weatherNoise < -0.35) {
      weatherCondition = 'Stormy';
      cloudCover = 0.9;
    } else if (weatherNoise < -0.15 && avgWindSpeed > 10) {
      weatherCondition = 'High Wind';
      cloudCover = 0.4;
    }

    // Temperature fluctuation (Cooler at night, warmer at 14:00)
    const tempDiurnal = temperature + 6 * Math.sin(((hourOfDay - 8) * Math.PI) / 12) + (Math.random() - 0.5) * 2;
    const tempEfficiencyFactor = Math.max(0.7, 1 - 0.004 * (tempDiurnal - 25)); // 0.4% loss per °C above 25°C

    // 1. Solar Irradiance Curve (Diurnal sine wave between 06:00 and 18:00)
    let solarIrradiance = 0;
    if (hourOfDay >= 6 && hourOfDay <= 18) {
      const solarAngle = Math.sin(((hourOfDay - 6) * Math.PI) / 12);
      const cloudAttenuation = 1 - cloudCover * 0.75;
      const noise = 1 + (Math.random() - 0.5) * randScale;
      solarIrradiance = Math.max(0, avgSolarIrradiance * solarAngle * cloudAttenuation * noise);
    }

    // 2. Wind Speed Curve (Weibull/stochastic fluctuations, higher at night/storms)
    const windStormBoost = weatherCondition === 'High Wind' || weatherCondition === 'Stormy' ? 1.5 : 1.0;
    const windNoise = 1 + (Math.random() - 0.5) * (randScale + weatherScale);
    const windSpeed = Math.max(0, avgWindSpeed * windStormBoost * windNoise);

    // Equipment status & failures
    if (maintenanceCooldown > 0) {
      maintenanceCooldown--;
      if (maintenanceCooldown === 0) currentSystemStatus = 'Operational';
    } else if (Math.random() < failureRate / 24) {
      currentSystemStatus = 'Failed';
      maintenanceCooldown = Math.floor(Math.random() * 6) + 2; // 2-8 hours outage
    } else if (cloudCover > 0.8 || windSpeed > 22) {
      currentSystemStatus = 'Degraded';
    } else {
      currentSystemStatus = 'Operational';
    }

    const healthMultiplier = currentSystemStatus === 'Failed' ? 0.05 : currentSystemStatus === 'Degraded' ? 0.6 : 1.0;
    const sysEfficiencyDec = (systemEfficiency / 100) * healthMultiplier;

    // Solar Energy Calculation (kWh)
    let solarGen = 0;
    if (systemType === 'solar' || systemType === 'hybrid') {
      const cap = systemType === 'hybrid' ? panelCapacity * 0.5 : panelCapacity;
      solarGen = (solarIrradiance / 1000) * cap * sysEfficiencyDec * tempEfficiencyFactor;
      solarGen = Math.max(0, solarGen);
    }

    // Wind Energy Power Curve Calculation (kWh)
    let windGen = 0;
    if (systemType === 'wind' || systemType === 'hybrid') {
      const cap = systemType === 'hybrid' ? turbineCapacity * 0.5 : turbineCapacity;
      let powerFactor = 0;
      if (windSpeed >= 3 && windSpeed < 12) {
        powerFactor = Math.pow((windSpeed - 3) / (12 - 3), 3);
      } else if (windSpeed >= 12 && windSpeed <= 25) {
        powerFactor = 1.0;
      } else {
        powerFactor = 0;
      }
      windGen = cap * powerFactor * sysEfficiencyDec;
      windGen = Math.max(0, windGen);
    }

    const totalGen = solarGen + windGen;
    const demandKWh = (panelCapacity + turbineCapacity) * 0.25 * (1 + 0.3 * Math.sin((hourOfDay * Math.PI) / 12));
    const timeStr = `${String(hourOfDay).padStart(2, '0')}:00`;

    hourlyData.push({
      id: `h_${h}`,
      timestamp: `Day ${dayNum} ${timeStr}`,
      day: dayNum,
      hour: hourOfDay,
      solarIrradiance: Number(solarIrradiance.toFixed(1)),
      windSpeed: Number(windSpeed.toFixed(1)),
      temperature: Number(tempDiurnal.toFixed(1)),
      solarGeneration: Number(solarGen.toFixed(2)),
      windGeneration: Number(windGen.toFixed(2)),
      totalGeneration: Number(totalGen.toFixed(2)),
      efficiency: Number((sysEfficiencyDec * 100).toFixed(1)),
      systemStatus: currentSystemStatus,
      weatherCondition,
      demandKWh: Number(demandKWh.toFixed(2)),
    });
  }

  // Aggregate into Daily Summaries
  const dailySummaries: DailySummaryPoint[] = [];
  for (let d = 1; d <= days; d++) {
    const dayHours = hourlyData.filter(item => item.day === d);
    const solarKWh = dayHours.reduce((sum, item) => sum + item.solarGeneration, 0);
    const windKWh = dayHours.reduce((sum, item) => sum + item.windGeneration, 0);
    const totalKWh = dayHours.reduce((sum, item) => sum + item.totalGeneration, 0);
    const avgIrradiance = dayHours.reduce((sum, item) => sum + item.solarIrradiance, 0) / 24;
    const avgWind = dayHours.reduce((sum, item) => sum + item.windSpeed, 0) / 24;
    const avgT = dayHours.reduce((sum, item) => sum + item.temperature, 0) / 24;
    const peakPower = Math.max(...dayHours.map(i => i.totalGeneration));

    const instCap = systemType === 'solar' ? panelCapacity : systemType === 'wind' ? turbineCapacity : (panelCapacity + turbineCapacity) / 2;
    const capacityFactor = (totalKWh / (instCap * 24)) * 100;
    const opHours = dayHours.filter(i => i.systemStatus !== 'Failed').length;
    const availability = (opHours / 24) * 100;

    let status: DailySummaryPoint['status'] = 'Normal';
    if (opHours < 18) status = 'Maintenance';
    else if (capacityFactor > 60) status = 'Peak Output';
    else if (capacityFactor < 15) status = 'Low Energy';

    dailySummaries.push({
      day: d,
      dateStr: `Day ${d}`,
      solarKWh: Number(solarKWh.toFixed(2)),
      windKWh: Number(windKWh.toFixed(2)),
      totalKWh: Number(totalKWh.toFixed(2)),
      avgIrradiance: Number(avgIrradiance.toFixed(1)),
      avgWindSpeed: Number(avgWind.toFixed(1)),
      avgTemp: Number(avgT.toFixed(1)),
      peakPowerkW: Number(peakPower.toFixed(2)),
      capacityFactor: Number(capacityFactor.toFixed(1)),
      efficiency: systemEfficiency,
      availability: Number(availability.toFixed(1)),
      status,
    });
  }

  return { hourlyData, dailySummaries };
}
