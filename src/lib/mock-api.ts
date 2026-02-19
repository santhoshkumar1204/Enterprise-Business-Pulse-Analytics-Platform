// Mock API data layer — all dashboard data centralized here for easy future ML integration

export interface PulseData {
  pulseScore: number;
  riskIndex: number;
  stabilityIndex: number;
  momentumIndex: number;
  sentimentIndex: number;
}

export interface TimeseriesPoint {
  date: string;
  value: number;
  upper?: number;
  lower?: number;
}

export interface Alert {
  id: string;
  title: string;
  description: string;
  severity: "high" | "medium" | "low";
  timestamp: string;
  action: string;
  category: string;
  escalationLevel?: number;
  expiresIn?: string;
}

export interface DataSource {
  id: string;
  name: string;
  type: string;
  status: "connected" | "disconnected" | "error";
  lastSync: string;
  dataFreshness?: "fresh" | "stale" | "expired";
  qualityScore?: number;
  reliability?: "high" | "medium" | "low";
}

export interface ScorecardEntry {
  department: string;
  kpiScore: number;
  pulseContribution: number;
  riskExposure: number;
  trend: "up" | "down" | "stable";
}

export interface MetricDefinition {
  id: string;
  name: string;
  description: string;
  source: string;
  formula: string;
  category: string;
}

export interface SavedScenario {
  id: string;
  name: string;
  timestamp: string;
  params: { workforceCost: number; marketingSpend: number; retentionRate: number; opEfficiency: number };
  result: { pulseScore: number; revenueImpact: number; riskVariation: number };
}

// /api/pulse
export const fetchPulse = (): PulseData => ({
  pulseScore: 74,
  riskIndex: 32,
  stabilityIndex: 81,
  momentumIndex: 67,
  sentimentIndex: 72,
});

// /api/command-center
export const fetchCommandCenter = () => ({
  pulseScore: 74,
  activeAlerts: 4,
  forecastChange: +3.2,
  systemHealth: "operational" as const,
  dataSyncStatus: "synced" as const,
  lastUpdate: "2 min ago",
});

// /api/sentiment
export const fetchSentimentTrend = (): TimeseriesPoint[] => {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return months.map((m, i) => ({ date: m, value: 60 + Math.round(Math.sin(i / 2) * 15 + Math.random() * 5) }));
};

// /api/forecast
export const fetchRevenueForecast = (): TimeseriesPoint[] => {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return months.map((m, i) => {
    const base = 12 + i * 1.8 + Math.random() * 3;
    return { date: m, value: +base.toFixed(1), upper: +(base + 2.5).toFixed(1), lower: +(base - 2).toFixed(1) };
  });
};

export const fetchChurnData = () => {
  const depts = ["Sales", "Support", "Product", "Engineering", "Marketing", "HR"];
  return depts.map(d => ({ department: d, probability: +(Math.random() * 30 + 5).toFixed(1) }));
};

export const fetchRadarData = () => {
  const metrics = ["Efficiency", "Quality", "Innovation", "Collaboration", "Delivery", "Satisfaction"];
  return metrics.map(m => ({ metric: m, score: Math.round(50 + Math.random() * 40) }));
};

export const fetchHeatmapData = () => {
  const weeks = ["W1", "W2", "W3", "W4"];
  const depts = ["Ops", "Sales", "Eng", "HR", "Fin"];
  return weeks.flatMap(w => depts.map(d => ({ week: w, dept: d, stability: Math.round(50 + Math.random() * 45) })));
};

export const fetchRiskVolatility = (): TimeseriesPoint[] => {
  const days = Array.from({ length: 30 }, (_, i) => `Day ${i + 1}`);
  return days.map(d => ({ date: d, value: +(15 + Math.random() * 25).toFixed(1) }));
};

// /api/alerts
export const fetchAlerts = (): Alert[] => [
  { id: "1", title: "Financial Volatility Rising", description: "Q3 revenue variance exceeds 2σ threshold. Market conditions indicate potential downturn risk.", severity: "high", timestamp: "2 min ago", action: "Review financial contingency plans and hedge exposure", category: "Finance", escalationLevel: 3, expiresIn: "24h" },
  { id: "2", title: "Employee Dissatisfaction Spike", description: "Workforce sentiment dropped 12 points in Engineering dept over the last 7 days.", severity: "high", timestamp: "15 min ago", action: "Schedule immediate all-hands with Engineering leadership", category: "HR", escalationLevel: 2, expiresIn: "48h" },
  { id: "3", title: "Customer Complaints Increasing", description: "Support ticket volume up 23% week-over-week. Average resolution time increasing.", severity: "medium", timestamp: "1 hour ago", action: "Allocate additional support resources and review top complaint categories", category: "Support", escalationLevel: 1, expiresIn: "72h" },
  { id: "4", title: "Supply Chain Risk Detected", description: "Primary vendor lead times have increased by 40%. Inventory buffer approaching minimum threshold.", severity: "medium", timestamp: "3 hours ago", action: "Activate secondary vendor agreements and increase safety stock", category: "Operations", escalationLevel: 1, expiresIn: "72h" },
  { id: "5", title: "Marketing ROI Declining", description: "Cost per acquisition increased 15% while conversion rates remain flat.", severity: "low", timestamp: "6 hours ago", action: "Review channel allocation and A/B test new creatives", category: "Marketing", escalationLevel: 0, expiresIn: "7d" },
  { id: "6", title: "Server Capacity Optimal", description: "All systems running within normal parameters. 99.97% uptime maintained.", severity: "low", timestamp: "12 hours ago", action: "Continue monitoring; no action required", category: "IT", escalationLevel: 0, expiresIn: "7d" },
];

// /api/scenario
export const computeScenario = (params: { workforceCost: number; marketingSpend: number; retentionRate: number; opEfficiency: number }) => {
  const base = 74;
  const impact = (params.retentionRate - 50) * 0.3 + (params.opEfficiency - 50) * 0.25 - (params.workforceCost - 50) * 0.15 + (params.marketingSpend - 50) * 0.1;
  const score = Math.min(100, Math.max(0, Math.round(base + impact)));
  const revenue = +(24.5 + impact * 0.3).toFixed(1);
  const risk = Math.min(100, Math.max(0, Math.round(32 - impact * 0.5)));
  return { pulseScore: score, revenueImpact: revenue, riskVariation: risk };
};

export const fetchDataSources = (): DataSource[] => [
  { id: "1", name: "SAP ERP", type: "ERP", status: "connected", lastSync: "2 min ago", dataFreshness: "fresh", qualityScore: 98, reliability: "high" },
  { id: "2", name: "Salesforce CRM", type: "CRM", status: "connected", lastSync: "5 min ago", dataFreshness: "fresh", qualityScore: 95, reliability: "high" },
  { id: "3", name: "Workday HRMS", type: "HRMS", status: "connected", lastSync: "10 min ago", dataFreshness: "fresh", qualityScore: 92, reliability: "high" },
  { id: "4", name: "Oracle Financials", type: "Finance", status: "disconnected", lastSync: "Never", dataFreshness: "expired", qualityScore: 0, reliability: "low" },
  { id: "5", name: "CSV Upload", type: "CSV", status: "disconnected", lastSync: "Never", dataFreshness: "expired", qualityScore: 0, reliability: "low" },
  { id: "6", name: "REST API", type: "API", status: "error", lastSync: "Failed 1h ago", dataFreshness: "stale", qualityScore: 45, reliability: "medium" },
];

// /api/scorecard
export const fetchScorecard = (): ScorecardEntry[] => [
  { department: "Engineering", kpiScore: 87, pulseContribution: 24, riskExposure: 12, trend: "up" },
  { department: "Sales", kpiScore: 78, pulseContribution: 20, riskExposure: 18, trend: "stable" },
  { department: "Marketing", kpiScore: 72, pulseContribution: 15, riskExposure: 22, trend: "up" },
  { department: "Support", kpiScore: 65, pulseContribution: 18, riskExposure: 28, trend: "down" },
  { department: "HR", kpiScore: 70, pulseContribution: 12, riskExposure: 15, trend: "stable" },
  { department: "Finance", kpiScore: 82, pulseContribution: 11, riskExposure: 20, trend: "down" },
];

// /api/metrics
export const fetchMetricsLibrary = (): MetricDefinition[] => [
  { id: "1", name: "Enterprise Pulse Score", description: "Composite health metric combining all signal domains", source: "All Sources", formula: "Σ(wᵢ × Sᵢ) / n, where wᵢ = domain weight, Sᵢ = normalized score", category: "Core" },
  { id: "2", name: "Risk Index", description: "Aggregate risk exposure across financial, operational, and market vectors", source: "Finance, Operations", formula: "√(Σ(rᵢ²)) × volatility_factor", category: "Risk" },
  { id: "3", name: "Stability Index", description: "Measures consistency and predictability of operational metrics", source: "Operations, HR", formula: "1 - (σ / μ) × 100, bounded [0, 100]", category: "Operations" },
  { id: "4", name: "Momentum Index", description: "Rate of change indicator across all KPIs over rolling window", source: "All Sources", formula: "Δ(KPI_avg) / Δt × normalization_constant", category: "Core" },
  { id: "5", name: "Sentiment Index", description: "Workforce and customer sentiment composite", source: "HRMS, CRM", formula: "0.6 × employee_NPS + 0.4 × customer_satisfaction", category: "People" },
  { id: "6", name: "Churn Probability", description: "Predicted customer churn rate by department", source: "CRM, Support", formula: "logistic_regression(tenure, satisfaction, usage_frequency)", category: "Customer" },
  { id: "7", name: "Revenue Forecast", description: "12-month projected revenue with confidence bands", source: "Finance, CRM", formula: "ARIMA(p,d,q) + seasonal_adjustment + trend_component", category: "Finance" },
  { id: "8", name: "Operational Efficiency", description: "Resource utilization vs output ratio", source: "ERP, Operations", formula: "output_value / (labor_cost + material_cost + overhead)", category: "Operations" },
  { id: "9", name: "Alert Severity Score", description: "Weighted urgency score for triggered alerts", source: "All Sources", formula: "impact × probability × (1 / time_to_resolution)", category: "Risk" },
  { id: "10", name: "Data Quality Index", description: "Measures completeness, accuracy, and timeliness of source data", source: "All Sources", formula: "(completeness × 0.4 + accuracy × 0.35 + timeliness × 0.25) × 100", category: "Governance" },
];

// /api/insights
export const fetchAIInsights = () => [
  { type: "risk" as const, title: "Risk Correlation Detected", text: "Financial volatility and workforce sentiment decline are showing 0.78 correlation over the last 30 days, suggesting interconnected stress factors." },
  { type: "anomaly" as const, title: "Anomaly in Support Metrics", text: "Customer complaint resolution time deviated 2.3σ from the rolling average — automated triage pipeline may be degraded." },
  { type: "opportunity" as const, title: "Growth Opportunity Identified", text: "Engineering delivery velocity improved 18% this quarter. Consider reallocating 10% budget from Marketing to Product to capitalize on momentum." },
  { type: "correlation" as const, title: "Cross-Domain Signal", text: "Employee retention rate in Sales correlates 0.82 with customer NPS, suggesting that stabilizing the Sales team could directly improve customer satisfaction." },
];

// /api/trend-narratives
export const fetchTrendNarratives = () => ({
  sentiment: "Workforce sentiment shows recovery momentum after Q2 intervention — up 6 points over 30 days with Engineering leading the rebound.",
  churn: "Customer churn probability is concentrated in Support and Sales — recommend targeted retention campaigns for at-risk segments.",
  revenue: "Revenue growth shows consistent upward momentum over the last 30 days, with Q4 projections exceeding budget by 4.2%.",
  radar: "Department performance is strongest in Efficiency and Delivery, with Innovation scoring below the 60th percentile — consider R&D investment.",
  risk: "Risk volatility has been trending upward since Day 18, with 3 breach events detected. Monitor closely for threshold activation.",
});

// Saved scenarios
export const getSavedScenarios = (): SavedScenario[] => JSON.parse(localStorage.getItem("synapse_scenarios") || "[]");
export const saveScenario = (scenario: SavedScenario) => {
  const scenarios = getSavedScenarios();
  scenarios.push(scenario);
  localStorage.setItem("synapse_scenarios", JSON.stringify(scenarios));
};

// Auth helpers
export interface User {
  email: string;
  password: string;
  name: string;
  role: "admin" | "executive" | "analyst";
}

export const getUsers = (): User[] => JSON.parse(localStorage.getItem("synapse_users") || "[]");
export const saveUser = (user: User) => {
  const users = getUsers();
  users.push(user);
  localStorage.setItem("synapse_users", JSON.stringify(users));
};
export const getCurrentUser = (): User | null => {
  const u = localStorage.getItem("synapse_current_user");
  return u ? JSON.parse(u) : null;
};
export const setCurrentUser = (user: User | null) => {
  if (user) localStorage.setItem("synapse_current_user", JSON.stringify(user));
  else localStorage.removeItem("synapse_current_user");
};
