import { CalculatorResult, ScheduleRow, SipInput } from "./types";

export function calculateSip({ monthlyInvestment, annualReturn, durationYears }: SipInput): CalculatorResult {
  const months = Math.round(durationYears * 12);
  const monthlyRate = annualReturn / 12 / 100;
  let balance = 0;
  let totalInterest = 0;
  const schedule: ScheduleRow[] = [];

  for (let month = 1; month <= months; month += 1) {
    balance += monthlyInvestment;
    const interest = balance * monthlyRate;
    balance += interest;
    totalInterest += interest;
    schedule.push({
      month,
      contribution: monthlyInvestment,
      withdrawal: 0,
      interest,
      balance,
    });
  }

  const totalInvestment = monthlyInvestment * months;

  return {
    totalInvestment,
    totalInterest,
    finalValue: balance,
    schedule,
  } satisfies CalculatorResult;
}
