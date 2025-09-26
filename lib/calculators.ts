export interface SipInput {
  monthlyInvestment: number;
  annualReturnPercent: number;
  durationYears: number;
  stepUpPercent?: number;
}

export interface SipOutput {
  totalInvested: number;
  maturityValue: number;
  growth: number;
  schedule: Array<{
    month: number;
    contribution: number;
    balance: number;
    interest: number;
  }>;
}

export function calculateSip(input: SipInput): SipOutput {
  const { monthlyInvestment, annualReturnPercent, durationYears, stepUpPercent = 0 } = input;
  const months = Math.round(durationYears * 12);
  const monthlyRate = annualReturnPercent / 100 / 12;
  let balance = 0;
  let invested = 0;
  const schedule: SipOutput['schedule'] = [];
  let currentContribution = monthlyInvestment;
  const stepUpMonths = stepUpPercent > 0 ? 12 : Infinity;

  for (let month = 1; month <= months; month += 1) {
    invested += currentContribution;
    balance = balance * (1 + monthlyRate) + currentContribution;
    const interest = balance * monthlyRate;
    schedule.push({ month, contribution: currentContribution, balance, interest });
    if (stepUpPercent > 0 && month % stepUpMonths === 0) {
      currentContribution *= 1 + stepUpPercent / 100;
    }
  }

  return {
    totalInvested: invested,
    maturityValue: balance,
    growth: balance - invested,
    schedule
  };
}

export interface SwpInput {
  startingCorpus: number;
  monthlyWithdrawal: number;
  annualReturnPercent: number;
}

export interface SwpOutput {
  monthsLasted: number;
  endingBalance: number;
  schedule: Array<{
    month: number;
    withdrawal: number;
    interest: number;
    closingBalance: number;
  }>;
}

export function calculateSwp(input: SwpInput): SwpOutput {
  const { startingCorpus, monthlyWithdrawal, annualReturnPercent } = input;
  const monthlyRate = annualReturnPercent / 100 / 12;
  let balance = startingCorpus;
  const schedule: SwpOutput['schedule'] = [];
  let month = 0;

  while (balance > 0 && month < 480) {
    month += 1;
    const interest = balance * monthlyRate;
    balance = balance + interest - monthlyWithdrawal;
    schedule.push({ month, withdrawal: monthlyWithdrawal, interest, closingBalance: Math.max(balance, 0) });
    if (balance <= 0) {
      balance = 0;
      break;
    }
  }

  return { monthsLasted: month, endingBalance: balance, schedule };
}

export interface FireInput {
  annualExpenses: number;
  inflationPercent: number;
  expectedReturnPercent: number;
  safeWithdrawalRatePercent: number;
  yearsToFire: number;
  currentCorpus: number;
}

export interface FireOutput {
  targetCorpus: number;
  monthlyInvestmentRequired: number;
}

export function calculateFire(input: FireInput): FireOutput {
  const {
    annualExpenses,
    inflationPercent,
    expectedReturnPercent,
    safeWithdrawalRatePercent,
    yearsToFire,
    currentCorpus
  } = input;
  const inflationAdjustedExpenses = annualExpenses * (1 + inflationPercent / 100) ** yearsToFire;
  const targetCorpus = inflationAdjustedExpenses / (safeWithdrawalRatePercent / 100);

  const monthlyRate = expectedReturnPercent / 100 / 12;
  const months = yearsToFire * 12;
  const futureValueCurrentCorpus = currentCorpus * (1 + monthlyRate) ** months;
  const requiredFutureValue = targetCorpus - futureValueCurrentCorpus;

  if (requiredFutureValue <= 0) {
    return { targetCorpus, monthlyInvestmentRequired: 0 };
  }

  const monthlyInvestmentRequired =
    (requiredFutureValue * monthlyRate) / ((1 + monthlyRate) ** months - 1);

  return { targetCorpus, monthlyInvestmentRequired };
}

export interface FutureValueInput {
  principal: number;
  annualReturnPercent: number;
  years: number;
  contributionMonthly?: number;
}

export function calculateFutureValue(input: FutureValueInput) {
  const { principal, annualReturnPercent, years, contributionMonthly = 0 } = input;
  const monthlyRate = annualReturnPercent / 100 / 12;
  const months = years * 12;
  let balance = principal * (1 + monthlyRate) ** months;
  if (contributionMonthly > 0) {
    balance += (contributionMonthly * ((1 + monthlyRate) ** months - 1)) / monthlyRate;
  }
  return balance;
}

export interface GoalPlannerInput {
  goalCostToday: number;
  yearsAway: number;
  inflationPercent: number;
  expectedReturnPercent: number;
}

export interface GoalPlannerOutput {
  futureCost: number;
  monthlyInvestmentRequired: number;
}

export function calculateGoalPlanner(input: GoalPlannerInput): GoalPlannerOutput {
  const { goalCostToday, yearsAway, inflationPercent, expectedReturnPercent } = input;
  const futureCost = goalCostToday * (1 + inflationPercent / 100) ** yearsAway;
  const months = yearsAway * 12;
  const monthlyRate = expectedReturnPercent / 100 / 12;
  const monthlyInvestmentRequired =
    (futureCost * monthlyRate) / ((1 + monthlyRate) ** months - 1);

  return {
    futureCost,
    monthlyInvestmentRequired
  };
}
