import { useState, useMemo } from 'react';
import confetti from 'canvas-confetti';
import { Sidebar } from './components/Sidebar';
import type { NavPageId } from './components/Sidebar';
import { Header } from './components/Header';
import { MathModal } from './components/MathModal';
import { MATH_EXPLANATIONS } from './math/academicExplanations';
import { PRESET_CONFIGS } from './simulation/presetData';
import { generateSimulationDataset } from './simulation/generator';
import { calculateStatisticalSummary } from './math/statsEngine';
import { calculatePerformanceMetrics } from './math/performanceEngine';
import { fitDistributions } from './math/probEngine';
import { evaluateSystemComparison } from './math/recommendationEngine';
import type { EnergySystemType, SimulationParams } from './types';

// Pages
import { DashboardPage } from './pages/DashboardPage';
import { SimulationPage } from './pages/SimulationPage';
import { StatisticalAnalysisPage } from './pages/StatisticalAnalysisPage';
import { ProbabilityAnalysisPage } from './pages/ProbabilityAnalysisPage';
import { DistributionsPage } from './pages/DistributionsPage';
import { ExpectedValuePage } from './pages/ExpectedValuePage';
import { CorrelationRegressionPage } from './pages/CorrelationRegressionPage';
import { PerformancePage } from './pages/PerformancePage';
import { SystemComparisonPage } from './pages/SystemComparisonPage';
import { MonteCarloPage } from './pages/MonteCarloPage';
import { RiskAnalysisPage } from './pages/RiskAnalysisPage';
import { ForecastingPage } from './pages/ForecastingPage';
import { WhatIfPage } from './pages/WhatIfPage';
import { DataTablePage } from './pages/DataTablePage';
import { ReportPage } from './pages/ReportPage';
import { SettingsPage } from './pages/SettingsPage';
import { AboutPage } from './pages/AboutPage';

export function App() {
  const [currentPage, setCurrentPage] = useState<NavPageId>('dashboard');
  const [selectedSystem, setSelectedSystem] = useState<EnergySystemType>('hybrid');
  const [isDemoActive, setIsDemoActive] = useState<boolean>(false);
  const [unit, setUnit] = useState<'kWh' | 'MWh'>('kWh');
  const [confidenceLevel, setConfidenceLevel] = useState<number>(95);

  // Simulation Parameters state
  const [params, setParams] = useState<SimulationParams>(() => PRESET_CONFIGS[0].params);

  // Math Info Modal state
  const [mathModal, setMathModal] = useState<{ isOpen: boolean; conceptKey?: string; liveVal?: string | number }>({
    isOpen: false,
  });

  // Master Dataset Generation
  const { hourlyData, dailySummaries } = useMemo(() => {
    const activeParams = { ...params, systemType: selectedSystem };
    return generateSimulationDataset(activeParams);
  }, [params, selectedSystem]);

  // Daily Totals & Stats
  const dailyTotals = useMemo(() => dailySummaries.map(d => d.totalKWh), [dailySummaries]);
  const stats = useMemo(() => calculateStatisticalSummary(dailyTotals), [dailyTotals]);

  // Installed Capacity & Performance Metrics
  const installedCapacityKW = useMemo(() => {
    return selectedSystem === 'solar'
      ? params.panelCapacity
      : selectedSystem === 'wind'
      ? params.turbineCapacity
      : params.panelCapacity + params.turbineCapacity;
  }, [selectedSystem, params]);

  const perf = useMemo(() => {
    return calculatePerformanceMetrics(hourlyData, installedCapacityKW, params.systemEfficiency);
  }, [hourlyData, installedCapacityKW, params.systemEfficiency]);

  // Distribution Fits
  const distributions = useMemo(() => fitDistributions(dailyTotals), [dailyTotals]);

  // Multi-System Comparison Engine Data
  const comparison = useMemo(() => {
    const solarDataset = generateSimulationDataset({ ...params, systemType: 'solar' });
    const solarTotals = solarDataset.dailySummaries.map(d => d.totalKWh);
    const solarStats = calculateStatisticalSummary(solarTotals);
    const solarPerf = calculatePerformanceMetrics(solarDataset.hourlyData, params.panelCapacity, params.systemEfficiency);

    const windDataset = generateSimulationDataset({ ...params, systemType: 'wind' });
    const windTotals = windDataset.dailySummaries.map(d => d.totalKWh);
    const windStats = calculateStatisticalSummary(windTotals);
    const windPerf = calculatePerformanceMetrics(windDataset.hourlyData, params.turbineCapacity, params.systemEfficiency);

    const hybridDataset = generateSimulationDataset({ ...params, systemType: 'hybrid' });
    const hybridTotals = hybridDataset.dailySummaries.map(d => d.totalKWh);
    const hybridStats = calculateStatisticalSummary(hybridTotals);
    const hybridPerf = calculatePerformanceMetrics(hybridDataset.hourlyData, params.panelCapacity + params.turbineCapacity, params.systemEfficiency);

    return evaluateSystemComparison(
      { ...solarPerf, ...solarStats },
      { ...windPerf, ...windStats },
      { ...hybridPerf, ...hybridStats }
    );
  }, [params]);

  // Math Modal Trigger Handler
  const handleOpenMathModal = (key: string, liveVal?: string | number) => {
    setMathModal({ isOpen: true, conceptKey: key, liveVal });
  };

  // Demo Launcher Handler
  const handleStartDemo = () => {
    setIsDemoActive(true);
    try {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
      });
    } catch (e) {
      // fallback
    }

    const demoPreset = PRESET_CONFIGS.find(p => p.id === 'academic_capstone_demo') || PRESET_CONFIGS[0];
    setParams(demoPreset.params);
    setSelectedSystem('hybrid');
    setCurrentPage('dashboard');
  };

  // Generate New Random Variates Data
  const handleGenerateNewData = () => {
    setParams(prev => ({ ...prev, seed: Math.random() }));
  };

  // Load Preset Handler
  const handleLoadPreset = (presetId: string) => {
    const preset = PRESET_CONFIGS.find(p => p.id === presetId);
    if (preset) {
      setParams(preset.params);
      setSelectedSystem(preset.params.systemType);
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 font-sans overflow-hidden">
      {/* Sidebar Navigation */}
      <Sidebar
        currentPage={currentPage}
        onPageSelect={setCurrentPage}
        selectedSystem={selectedSystem}
        onSystemSelect={setSelectedSystem}
        onStartDemo={handleStartDemo}
        isDemoActive={isDemoActive}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <Header
          currentPage={currentPage}
          selectedSystem={selectedSystem}
          onGenerateNewData={handleGenerateNewData}
          onOpenAbout={() => setCurrentPage('about')}
          onStartDemo={handleStartDemo}
        />

        <main className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
          {currentPage === 'dashboard' && (
            <DashboardPage
              dailySummaries={dailySummaries}
              stats={stats}
              perf={perf}
              selectedSystem={selectedSystem}
              normalFit={distributions.normal}
              onOpenMathModal={handleOpenMathModal}
              onNavigate={setCurrentPage}
            />
          )}

          {currentPage === 'simulation' && (
            <SimulationPage
              params={params}
              onUpdateParams={setParams}
              onRunSimulation={handleGenerateNewData}
              onLoadPreset={handleLoadPreset}
            />
          )}

          {currentPage === 'statistics' && (
            <StatisticalAnalysisPage
              stats={stats}
              onOpenMathModal={handleOpenMathModal}
            />
          )}

          {currentPage === 'probability' && (
            <ProbabilityAnalysisPage
              generationValues={dailyTotals}
              stats={stats}
              onOpenMathModal={handleOpenMathModal}
            />
          )}

          {currentPage === 'distributions' && (
            <DistributionsPage
              distributions={distributions}
              onOpenMathModal={handleOpenMathModal}
            />
          )}

          {currentPage === 'expected-value' && (
            <ExpectedValuePage
              generationValues={dailyTotals}
              onOpenMathModal={handleOpenMathModal}
            />
          )}

          {currentPage === 'correlation-regression' && (
            <CorrelationRegressionPage
              hourlyData={hourlyData}
              onOpenMathModal={handleOpenMathModal}
            />
          )}

          {currentPage === 'performance' && (
            <PerformancePage
              perf={perf}
              stats={stats}
              onOpenMathModal={handleOpenMathModal}
            />
          )}

          {currentPage === 'comparison' && (
            <SystemComparisonPage comparison={comparison} />
          )}

          {currentPage === 'monte-carlo' && (
            <MonteCarloPage
              stats={stats}
              equipmentFailureProb={params.equipmentFailureProb}
              weatherVariability={params.weatherVariability}
              onOpenMathModal={handleOpenMathModal}
            />
          )}

          {currentPage === 'risk' && (
            <RiskAnalysisPage
              stats={stats}
              perf={perf}
              equipmentFailureProb={params.equipmentFailureProb}
              weatherVariability={params.weatherVariability}
            />
          )}

          {currentPage === 'forecasting' && (
            <ForecastingPage dailySummaries={dailySummaries} />
          )}

          {currentPage === 'what-if' && (
            <WhatIfPage
              baselineParams={params}
              baselineStats={stats}
              baselinePerf={perf}
            />
          )}

          {currentPage === 'data-table' && (
            <DataTablePage hourlyData={hourlyData} />
          )}

          {currentPage === 'reports' && (
            <ReportPage
              dailySummaries={dailySummaries}
              stats={stats}
              perf={perf}
              selectedSystem={selectedSystem}
              comparison={comparison}
              normalFit={distributions.normal}
              equipmentFailureProb={params.equipmentFailureProb}
              weatherVariability={params.weatherVariability}
            />
          )}

          {currentPage === 'settings' && (
            <SettingsPage
              unit={unit}
              onUnitChange={setUnit}
              confidenceLevel={confidenceLevel}
              onConfidenceLevelChange={setConfidenceLevel}
              onResetData={handleGenerateNewData}
            />
          )}

          {currentPage === 'about' && <AboutPage />}
        </main>
      </div>

      {/* Global Academic Information Modal */}
      <MathModal
        isOpen={mathModal.isOpen}
        onClose={() => setMathModal({ isOpen: false })}
        concept={mathModal.conceptKey ? MATH_EXPLANATIONS[mathModal.conceptKey] : undefined}
        liveValue={mathModal.liveVal}
      />
    </div>
  );
}
