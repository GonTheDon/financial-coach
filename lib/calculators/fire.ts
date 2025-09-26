import { CalculatorResult, FireInput, ScheduleRow } from "./types";

export function calculateFire({
  targetCorpus,
  annualReturn,
  inflation,
  years,
  safeWithdrawalRate,
}: FireInput): CalculatorResult & { monthlyInvestmentRequired: number; retirementIncome: number } {
  const realReturn = (1 + annualReturn / 100) / (1 + inflation / 100) - 1;
  const monthlyRate = realReturn / 12;
  const months = years * 12;
  const inflationFactor = 1 + inflation / 100;

  const simulate = (base: number) => {
    let balance = 0;
    for (let month = 1; month <= months; month += 1) {
      const growth = balance * monthlyRate;
      balance += growth;
      const monthInflation = Math.pow(inflationFactor, (month - 1) / 12);
      const contribution = base * monthInflation;
      balance += contribution;
    }
    return balance;
  };

  let low = 0;
  let high = targetCorpus;
  for (let i = 0; i < 80; i += 1) {
    const mid = (low + high) / 2;
    const balance = simulate(mid);
    if (balance >= targetCorpus) {
      high = mid;
    } else {
      low = mid;
    }
  }

  const monthlyInvestmentRequired = high;

  let balance = 0;
  const schedule: ScheduleRow[] = [];
  let totalInterest = 0;
  let totalInvestment = 0;

  for (let month = 1; month <= months; month += 1) {
    const growth = balance * monthlyRate;
    balance += growth;
    const monthInflation = Math.pow(inflationFactor, (month - 1) / 12);
    const contribution = monthlyInvestmentRequired * monthInflation;
    balance += contribution;
    totalInvestment += contribution;
    totalInterest += growth;
    schedule.push({
      month,
      contribution,
      withdrawal: 0,
      interest: growth,
      balance,
    });
  }

  const retirementIncome = targetCorpus * (safeWithdrawalRate / 100) / 12;

  return {
    totalInvestment,
    totalInterest,
    finalValue: balance,
    schedule,
    monthlyInvestmentRequired,
    retirementIncome,
  };
}
