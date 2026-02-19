// SimulationService — Scenario management with localStorage persistence
// Handles: compute, save, load, compare, delete scenarios

import { computeScenarioFromParams } from './PulseEngine';

export interface SimulationParams {
  workforceCost: number;
  marketingSpend: number;
  retentionRate: number;
  opEfficiency: number;
}

export interface ScenarioResult {
  pulseScore: number;
  revenueImpact: number;
  riskVariation: number;
  domainScores?: {
    workforceScore: number;
    customerScore: number;
    financialScore: number;
    operationalScore: number;
  };
  riskLevel?: string;
  stabilityCategory?: string;
}

export interface SavedScenario {
  id: string;
  name: string;
  timestamp: string;
  params: SimulationParams;
  result: ScenarioResult;
}

const SCENARIOS_KEY = 'synapse_scenarios';
const delay = (ms: number = 150) => new Promise(resolve => setTimeout(resolve, ms));

export const SimulationService = {
  // POST /api/simulation/compute
  async computeScenario(params: SimulationParams): Promise<ScenarioResult> {
    await delay(200);
    return computeScenarioFromParams(params);
  },

  // GET /api/simulation/scenarios
  async getSavedScenarios(): Promise<SavedScenario[]> {
    await delay(100);
    return JSON.parse(localStorage.getItem(SCENARIOS_KEY) || '[]');
  },

  // POST /api/simulation/scenarios
  async saveScenario(scenario: SavedScenario): Promise<void> {
    await delay(100);
    const scenarios = JSON.parse(localStorage.getItem(SCENARIOS_KEY) || '[]');
    scenarios.push(scenario);
    localStorage.setItem(SCENARIOS_KEY, JSON.stringify(scenarios));
  },

  // DELETE /api/simulation/scenarios/:id
  async deleteScenario(id: string): Promise<void> {
    await delay(100);
    const scenarios = JSON.parse(localStorage.getItem(SCENARIOS_KEY) || '[]') as SavedScenario[];
    const filtered = scenarios.filter(s => s.id !== id);
    localStorage.setItem(SCENARIOS_KEY, JSON.stringify(filtered));
  },

  // GET /api/simulation/compare
  async compareScenarios(ids: string[]): Promise<SavedScenario[]> {
    await delay(100);
    const scenarios = JSON.parse(localStorage.getItem(SCENARIOS_KEY) || '[]') as SavedScenario[];
    return scenarios.filter(s => ids.includes(s.id));
  },

  // Generate forecast data for a scenario
  generateForecastData(result: ScenarioResult) {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return months.map((month, i) => ({
      month,
      value: +(result.revenueImpact + i * 0.8 + (Math.sin(i) * 1.5)).toFixed(1),
    }));
  },

  // Get comparison chart data
  getComparisonChartData(scenarios: SavedScenario[]) {
    return scenarios.slice(-4).map(s => ({
      name: s.name.slice(0, 12),
      pulse: s.result.pulseScore,
      revenue: s.result.revenueImpact,
      risk: s.result.riskVariation,
    }));
  },
};
