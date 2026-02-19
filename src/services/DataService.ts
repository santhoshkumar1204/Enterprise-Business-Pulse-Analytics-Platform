// DataService — Centralized data fetching layer
// All components fetch data through this service only
// Currently uses local JSON + simulated async delay
// Future: replace fetch calls with actual API endpoints

import pulseDataJson from '@/data/pulseData.json';
import forecastDataJson from '@/data/forecastData.json';
import domainDataJson from '@/data/domainData.json';
import alertDataJson from '@/data/alertData.json';
import simulationDataJson from '@/data/simulationData.json';
import { calculatePulseScore, type PulseInput } from './PulseEngine';

// Simulate async API delay
const delay = (ms: number = 150) => new Promise(resolve => setTimeout(resolve, ms));

// Apply timeframe filtering to timeseries data
function filterByTimeframe(data: any[], tf: string): any[] {
  if (tf === '7d') return data.slice(-7);
  if (tf === '30d') return data;
  if (tf === '90d') return data;
  return data;
}

// Apply department filter
function filterByDepartment(data: any[], department: string | null, deptKey: string = 'department'): any[] {
  if (!department || department === 'all') return data;
  return data.filter(d => d[deptKey] === department);
}

export const DataService = {
  // GET /api/pulse
  async fetchPulse(domainScores?: PulseInput) {
    await delay();
    const scores = domainScores || pulseDataJson.domainScores as PulseInput;
    const result = calculatePulseScore(scores);
    return {
      pulseScore: result.pulseScore,
      riskIndex: result.riskIndex,
      stabilityIndex: result.stabilityIndex,
      momentumIndex: result.momentumIndex,
      sentimentIndex: result.sentimentIndex,
      riskLevel: result.riskLevel,
      stabilityCategory: result.stabilityCategory,
      domainScores: scores,
    };
  },

  // GET /api/command-center
  async fetchCommandCenter() {
    await delay();
    const pulse = await this.fetchPulse();
    return {
      ...pulseDataJson.commandCenter,
      pulseScore: pulse.pulseScore,
      lastUpdate: new Date().toLocaleTimeString(),
    };
  },

  // GET /api/sentiment?tf=
  async fetchSentimentTrend(tf: string = '30d') {
    await delay();
    return filterByTimeframe(forecastDataJson.sentimentTrend, tf);
  },

  // GET /api/sentiment/previous?tf=
  async fetchPreviousSentimentTrend(tf: string = '30d') {
    await delay();
    return filterByTimeframe(forecastDataJson.previousPeriod.sentimentTrend, tf);
  },

  // GET /api/forecast?tf=
  async fetchRevenueForecast(tf: string = '30d') {
    await delay();
    return filterByTimeframe(forecastDataJson.revenueForecast, tf);
  },

  // GET /api/forecast/previous
  async fetchPreviousRevenueForecast(tf: string = '30d') {
    await delay();
    return filterByTimeframe(forecastDataJson.previousPeriod.revenueForecast, tf);
  },

  // GET /api/churn?department=
  async fetchChurnData(department: string | null = null) {
    await delay();
    return filterByDepartment(forecastDataJson.churnData, department);
  },

  // GET /api/churn/previous
  async fetchPreviousChurnData() {
    await delay();
    return forecastDataJson.previousPeriod.churnData;
  },

  // GET /api/radar
  async fetchRadarData() {
    await delay();
    return forecastDataJson.radarData;
  },

  // GET /api/risk?tf=
  async fetchRiskVolatility(tf: string = '30d') {
    await delay();
    return filterByTimeframe(forecastDataJson.riskVolatility, tf);
  },

  // GET /api/narratives
  async fetchTrendNarratives() {
    await delay();
    return pulseDataJson.trendNarratives;
  },

  // GET /api/insights
  async fetchAIInsights() {
    await delay();
    return pulseDataJson.aiInsights;
  },

  // GET /api/kpi-comparison
  async fetchKPIComparison() {
    await delay();
    return pulseDataJson.kpiComparison;
  },

  // GET /api/scorecard?department=
  async fetchScorecard(department: string | null = null) {
    await delay();
    const entries = domainDataJson.departments.map(d => ({
      department: d.name,
      kpiScore: d.kpiScore,
      pulseContribution: d.pulseContribution,
      riskExposure: d.riskExposure,
      trend: d.trend as 'up' | 'down' | 'stable',
    }));
    return filterByDepartment(entries, department, 'department');
  },

  // GET /api/departments
  async fetchDepartments() {
    await delay();
    return domainDataJson.departments;
  },

  // GET /api/data-sources
  async fetchDataSources() {
    await delay();
    return domainDataJson.dataSources;
  },

  // GET /api/metrics
  async fetchMetricsLibrary() {
    await delay();
    return domainDataJson.metricsLibrary;
  },

  // GET /api/simulation/defaults
  async fetchSimulationDefaults() {
    await delay();
    return simulationDataJson;
  },

  // GET /api/drilldown/:title
  async fetchDrillDownData(title: string) {
    await delay();
    const departments = ['Sales', 'Engineering', 'Marketing', 'HR', 'Finance', 'Operations'];
    // Generate deterministic data based on title
    const seed = title.length;
    return departments.map((d, i) => ({
      dept: d,
      current: Math.round(40 + ((seed * (i + 1) * 7) % 50)),
      previous: Math.round(40 + ((seed * (i + 1) * 5) % 50)),
      trend: Math.round(-15 + ((seed * (i + 1) * 3) % 30)),
    }));
  },

  // Global search across all data
  async globalSearch(query: string) {
    await delay(100);
    if (!query || query.length < 2) return [];

    const q = query.toLowerCase();
    const results: Array<{ label: string; category: string; to: string; description?: string }> = [];

    // Search alerts
    alertDataJson.alerts.forEach(a => {
      if (a.title.toLowerCase().includes(q) || a.description.toLowerCase().includes(q) || a.category.toLowerCase().includes(q)) {
        results.push({ label: a.title, category: 'Alert', to: '/alerts', description: a.description.slice(0, 80) });
      }
    });

    // Search departments
    domainDataJson.departments.forEach(d => {
      if (d.name.toLowerCase().includes(q)) {
        results.push({ label: d.name, category: 'Department', to: '/scorecard', description: `KPI: ${d.kpiScore} | Risk: ${d.riskExposure}%` });
      }
    });

    // Search metrics
    domainDataJson.metricsLibrary.forEach(m => {
      if (m.name.toLowerCase().includes(q) || m.description.toLowerCase().includes(q)) {
        results.push({ label: m.name, category: 'Metric', to: '/metrics', description: m.description.slice(0, 80) });
      }
    });

    // Search data sources
    domainDataJson.dataSources.forEach(ds => {
      if (ds.name.toLowerCase().includes(q) || ds.type.toLowerCase().includes(q)) {
        results.push({ label: ds.name, category: 'Data Source', to: '/data-sources', description: `${ds.type} — ${ds.status}` });
      }
    });

    // Static page results
    const pages = [
      { label: 'Dashboard', to: '/dashboard' },
      { label: 'Alerts', to: '/alerts' },
      { label: 'Simulation', to: '/simulation' },
      { label: 'Scorecard', to: '/scorecard' },
      { label: 'Metrics Library', to: '/metrics' },
      { label: 'Data Sources', to: '/data-sources' },
      { label: 'Settings', to: '/settings' },
    ];
    pages.forEach(p => {
      if (p.label.toLowerCase().includes(q)) {
        results.push({ ...p, category: 'Page' });
      }
    });

    return results.slice(0, 10);
  },
};
