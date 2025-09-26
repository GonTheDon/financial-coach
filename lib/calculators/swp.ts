import { CalculatorResult, ScheduleRow, SwpInput } from "./types";

export function calculateSwp({ initialCorpus, monthlyWithdrawal, annualReturn }: SwpInput): CalculatorResult {
  const monthlyRate = annualReturn / 12 / 100;
  let balance = initialCorpus;
  let month = 0;
  let totalInterest = 0;
  let totalWithdrawal = 0;
  const schedule: ScheduleRow[] = [];

  while (balance > 0 && month < 1200) {
    month += 1;
    const interest = balance * monthlyRate;
    balance += interest;
    totalInterest += interest;
    let withdrawal = monthlyWithdrawal;
    if (withdrawal > balance) {
      withdrawal = balance;
    }
    balance -= withdrawal;
    totalWithdrawal += withdrawal;
    schedule.push({
      month,
      contribution: 0,
      withdrawal,
      interest,
      balance,
    });
    if (balance <= 0.0001) {
      balance = 0;
      break;
    }
  }

  return {
    totalInvestment: initialCorpus,
    totalWithdrawal,
    totalInterest,
    finalValue: balance,
    schedule,
  } satisfies CalculatorResult;
}
