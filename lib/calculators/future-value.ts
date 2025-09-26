import { calculateSip } from "./sip";
import { CalculatorResult, FutureValueInput, GoalPlannerInput } from "./types";

export function calculateFutureValue({ presentValue, annualReturn, years }: FutureValueInput): number {
  const rate = annualReturn / 100;
  return presentValue * (1 + rate) ** years;
}

export function calculateGoalPlanner({
  monthlyInvestment,
  annualReturn,
  durationYears,
  goalAmount,
}: GoalPlannerInput): CalculatorResult & { goalGap: number } {
  const sipResult = calculateSip({ monthlyInvestment, annualReturn, durationYears });
  const goalGap = goalAmount - sipResult.finalValue;
  return { ...sipResult, goalGap };
}
