// PulseEngine — Core calculation logic for Enterprise Pulse Score
// Weighted formula: Pulse = (0.25 * workforce) + (0.30 * customer) + (0.25 * financial) + (0.20 * operational)

export interface PulseInput {
  workforceScore: number;
  customerScore: number;
  financialScore: number;
  operationalScore: number;
}

export interface PulseResult {
  pulseScore: number;
  riskLevel: 'critical' | 'high' | 'moderate' | 'low';
  stabilityCategory: 'unstable' | 'volatile' | 'stable' | 'resilient';
  riskIndex: number;
  stabilityIndex: number;
  momentumIndex: number;
  sentimentIndex: number;
}

const WEIGHTS = {
  workforce: 0.25,
  customer: 0.30,
  financial: 0.25,
  operational: 0.20,
};

export function calculatePulseScore(input: PulseInput): PulseResult {
  const { workforceScore, customerScore, financialScore, operationalScore } = input;

  const pulseScore = Math.round(
    WEIGHTS.workforce * workforceScore +
    WEIGHTS.customer * customerScore +
    WEIGHTS.financial * financialScore +
    WEIGHTS.operational * operationalScore
  );

  const clampedPulse = Math.min(100, Math.max(0, pulseScore));

  // Risk level based on pulse score
  let riskLevel: PulseResult['riskLevel'];
  if (clampedPulse < 30) riskLevel = 'critical';
  else if (clampedPulse < 50) riskLevel = 'high';
  else if (clampedPulse < 70) riskLevel = 'moderate';
  else riskLevel = 'low';

  // Stability category
  let stabilityCategory: PulseResult['stabilityCategory'];
  const variance = Math.abs(workforceScore - customerScore) + Math.abs(financialScore - operationalScore);
  if (variance > 40) stabilityCategory = 'unstable';
  else if (variance > 25) stabilityCategory = 'volatile';
  else if (variance > 10) stabilityCategory = 'stable';
  else stabilityCategory = 'resilient';

  // Derived indices
  const riskIndex = Math.min(100, Math.max(0, Math.round(100 - clampedPulse + (variance * 0.3))));
  const stabilityIndex = Math.min(100, Math.max(0, Math.round(100 - variance * 1.2)));
  const momentumIndex = Math.min(100, Math.max(0, Math.round((workforceScore + operationalScore) / 2 - 5 + Math.random() * 10)));
  const sentimentIndex = Math.min(100, Math.max(0, Math.round((workforceScore + customerScore) / 2)));

  return {
    pulseScore: clampedPulse,
    riskLevel,
    stabilityCategory,
    riskIndex,
    stabilityIndex,
    momentumIndex,
    sentimentIndex,
  };
}

// Compute scenario impact — used by Simulation page
export function computeScenarioFromParams(params: {
  workforceCost: number;
  marketingSpend: number;
  retentionRate: number;
  opEfficiency: number;
}) {
  const base = 74;
  const impact =
    (params.retentionRate - 50) * 0.3 +
    (params.opEfficiency - 50) * 0.25 -
    (params.workforceCost - 50) * 0.15 +
    (params.marketingSpend - 50) * 0.1;

  const workforceScore = Math.min(100, Math.max(0, Math.round(72 - (params.workforceCost - 50) * 0.3 + (params.marketingSpend - 50) * 0.1)));
  const customerScore = Math.min(100, Math.max(0, Math.round(68 + (params.retentionRate - 50) * 0.4)));
  const financialScore = Math.min(100, Math.max(0, Math.round(81 - (params.workforceCost - 50) * 0.2 + (params.opEfficiency - 50) * 0.15)));
  const operationalScore = Math.min(100, Math.max(0, Math.round(74 + (params.opEfficiency - 50) * 0.3)));

  const pulseResult = calculatePulseScore({ workforceScore, customerScore, financialScore, operationalScore });

  const score = Math.min(100, Math.max(0, Math.round(base + impact)));
  const revenue = +(24.5 + impact * 0.3).toFixed(1);
  const risk = Math.min(100, Math.max(0, Math.round(32 - impact * 0.5)));

  return {
    pulseScore: score,
    revenueImpact: revenue,
    riskVariation: risk,
    domainScores: { workforceScore, customerScore, financialScore, operationalScore },
    riskLevel: pulseResult.riskLevel,
    stabilityCategory: pulseResult.stabilityCategory,
  };
}
