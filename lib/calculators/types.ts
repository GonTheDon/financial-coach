export interface ScheduleRow {
  month: number;
  contribution: number;
  withdrawal: number;
  interest: number;
  balance: number;
}

export interface CalculatorResult {
  totalInvestment: number;
  totalWithdrawal?: number;
  totalInterest: number;
  finalValue: number;
  schedule: ScheduleRow[];
}

export interface SipInput {
  monthlyInvestment: number;
  annualReturn: number; // as percentage
  durationYears: number;
}

export interface SwpInput {
  initialCorpus: number;
  monthlyWithdrawal: number;
  annualReturn: number; // percentage
}

export interface FireInput {
  targetCorpus: number;
  annualReturn: number; // percent
  inflation: number; // percent
  years: number;
  safeWithdrawalRate: number; // percent
}

export interface FutureValueInput {
  presentValue: number;
  annualReturn: number; // percent
  years: number;
}

export interface GoalPlannerInput extends SipInput {
  goalAmount: number;
}

export interface RecommendationContext {
  riskBand: "Conservative" | "Balanced" | "Aggressive";
  monthlySavings: number;
  horizonYears: number;
}
