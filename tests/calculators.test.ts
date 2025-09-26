import { describe, expect, it } from "vitest";
import { calculateFire, calculateGoalPlanner, calculateSip, calculateSwp } from "../lib/calculators";

const tolerance = 0.001;

function closeTo(actual: number, expected: number) {
  if (expected === 0) {
    expect(Math.abs(actual)).toBeLessThan(0.01);
    return;
  }
  expect(Math.abs(actual - expected) / expected).toBeLessThan(tolerance);
}

describe("SIP calculator", () => {
  it("matches spreadsheet projection", () => {
    const result = calculateSip({ monthlyInvestment: 10000, annualReturn: 12, durationYears: 10 });
    closeTo(result.finalValue, 2323390.76);
    closeTo(result.totalInvestment, 1200000);
  });

  it("handles zero return by matching contributions", () => {
    const result = calculateSip({ monthlyInvestment: 5000, annualReturn: 0, durationYears: 5 });
    closeTo(result.finalValue, 5000 * 12 * 5);
    closeTo(result.totalInterest, 0);
  });
});

describe("SWP calculator", () => {
  it("depletes corpus within tolerance", () => {
    const result = calculateSwp({ initialCorpus: 2500000, monthlyWithdrawal: 25000, annualReturn: 8 });
    expect(result.schedule.length).toBeGreaterThan(120);
    expect(result.schedule.length).toBeLessThan(500);
  });

  it("supports negative return environments", () => {
    const result = calculateSwp({ initialCorpus: 1000000, monthlyWithdrawal: 40000, annualReturn: -2 });
    expect(result.schedule[0]?.interest).toBeLessThan(0);
    expect(result.schedule[result.schedule.length - 1]?.balance).toBe(0);
  });
});

describe("FIRE calculator", () => {
  it("computes required monthly investment", () => {
    const result = calculateFire({
      targetCorpus: 50000000,
      annualReturn: 11,
      inflation: 5,
      years: 20,
      safeWithdrawalRate: 4,
    });
    closeTo(result.monthlyInvestmentRequired, 72562.52);
  });
});

describe("Goal planner", () => {
  it("returns goal gap", () => {
    const result = calculateGoalPlanner({
      monthlyInvestment: 15000,
      annualReturn: 11,
      durationYears: 15,
      goalAmount: 30000000,
    });
    expect(result.goalGap).toBeGreaterThan(0);
  });
});
