import { describe, expect, it } from 'vitest';
import {
  calculateSip,
  calculateSwp,
  calculateFire,
  calculateFutureValue,
  calculateGoalPlanner
} from '@/lib/calculators';

describe('calculateSip', () => {
  it('matches spreadsheet approximation', () => {
    const result = calculateSip({ monthlyInvestment: 15000, annualReturnPercent: 12, durationYears: 15 });
    expect(result.totalInvested).toBeCloseTo(15000 * 12 * 15, 2);
    expect(result.maturityValue).toBeCloseTo(7493702.96, 2);
  });
});

describe('calculateSwp', () => {
  it('depletes corpus over time', () => {
    const result = calculateSwp({ startingCorpus: 5000000, monthlyWithdrawal: 40000, annualReturnPercent: 7 });
    expect(result.monthsLasted).toBeGreaterThan(0);
    expect(result.schedule[0].withdrawal).toBe(40000);
  });
});

describe('calculateFire', () => {
  it('computes target corpus within tolerance', () => {
    const result = calculateFire({
      annualExpenses: 900000,
      inflationPercent: 5,
      expectedReturnPercent: 10,
      safeWithdrawalRatePercent: 3.5,
      yearsToFire: 20,
      currentCorpus: 1200000
    });
    const target = 900000 * (1 + 0.05) ** 20 / 0.035;
    expect(result.targetCorpus).toBeCloseTo(target, 0);
  });
});

describe('calculateFutureValue', () => {
  it('grows corpus with contributions', () => {
    const future = calculateFutureValue({ principal: 1000000, annualReturnPercent: 10, years: 10, contributionMonthly: 10000 });
    expect(future).toBeGreaterThan(1000000);
  });
});

describe('calculateGoalPlanner', () => {
  it('matches target requirement', () => {
    const result = calculateGoalPlanner({ goalCostToday: 2500000, yearsAway: 12, inflationPercent: 5, expectedReturnPercent: 11 });
    expect(result.futureCost).toBeGreaterThan(2500000);
    expect(result.monthlyInvestmentRequired).toBeGreaterThan(0);
  });
});
