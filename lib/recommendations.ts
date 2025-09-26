import { RiskBand } from "@prisma/client";
import { RecommendationContext } from "./calculators";

const ALLOCATION: Record<RiskBand, Record<string, number>> = {
  Conservative: { "Equity India": 0.25, "Equity Global": 0.1, Debt: 0.45, Gold: 0.15, Cash: 0.05 },
  Balanced: { "Equity India": 0.45, "Equity Global": 0.15, Debt: 0.3, Gold: 0.07, Cash: 0.03 },
  Aggressive: { "Equity India": 0.6, "Equity Global": 0.2, Debt: 0.12, Gold: 0.05, Cash: 0.03 },
};

export interface RecommendationSummary {
  allocation: Array<{ asset: string; weight: number }>;
  rationale: string;
  nextSteps: string[];
}

export function buildRecommendation(context: RecommendationContext & { riskBand: RiskBand }): RecommendationSummary {
  const allocation = Object.entries(ALLOCATION[context.riskBand]).map(([asset, weight]) => ({ asset, weight }));
  const rationale = `Based on a ${context.riskBand.toLowerCase()} risk profile with a monthly surplus of ₹${context.monthlySavings.toLocaleString(
    "en-IN",
  )} over ${context.horizonYears} years, the suggested allocation balances growth and downside protection.`;

  const nextSteps = [
    "Automate SIP contributions matching the recommended asset weights.",
    "Review emergency corpus to cover at least 6 months of expenses.",
    "Rebalance annually or when weights deviate by more than 5%.",
  ];

  return { allocation, rationale, nextSteps };
}
