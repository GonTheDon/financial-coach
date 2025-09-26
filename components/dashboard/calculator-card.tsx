"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { z } from "zod";
import { calculateFire, calculateGoalPlanner, calculateSip, calculateSwp } from "../../lib/calculators";
import { formatCurrency } from "../../lib/utils";
import { Button } from "../ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

const sipSchema = z.object({
  monthlyInvestment: z.coerce.number().min(0),
  annualReturn: z.coerce.number().min(0),
  durationYears: z.coerce.number().min(1),
});

const swpSchema = z.object({
  initialCorpus: z.coerce.number().min(0),
  monthlyWithdrawal: z.coerce.number().min(0),
  annualReturn: z.coerce.number().min(0),
});

const fireSchema = z.object({
  targetCorpus: z.coerce.number().min(0),
  annualReturn: z.coerce.number().min(0),
  inflation: z.coerce.number().min(0),
  years: z.coerce.number().min(1),
  safeWithdrawalRate: z.coerce.number().min(1),
});

const goalSchema = z.object({
  monthlyInvestment: z.coerce.number().min(0),
  annualReturn: z.coerce.number().min(0),
  durationYears: z.coerce.number().min(1),
  goalAmount: z.coerce.number().min(0),
});

type CalculatorType = "SIP" | "SWP" | "FIRE" | "Goal";

const schemaMap: Record<CalculatorType, z.ZodTypeAny> = {
  SIP: sipSchema,
  SWP: swpSchema,
  FIRE: fireSchema,
  Goal: goalSchema,
};

const defaultValues: Record<CalculatorType, Record<string, number>> = {
  SIP: { monthlyInvestment: 10000, annualReturn: 12, durationYears: 10 },
  SWP: { initialCorpus: 2500000, monthlyWithdrawal: 25000, annualReturn: 8 },
  FIRE: { targetCorpus: 50000000, annualReturn: 11, inflation: 5, years: 20, safeWithdrawalRate: 4 },
  Goal: { monthlyInvestment: 15000, annualReturn: 11, durationYears: 15, goalAmount: 30000000 },
};

function ResultView({ calculator, values }: { calculator: CalculatorType; values: Record<string, number> }) {
  if (calculator === "SIP") {
    const result = calculateSip(values as z.infer<typeof sipSchema>);
    return (
      <dl className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <dt className="text-slate-500">Final corpus</dt>
          <dd className="text-base font-semibold text-slate-900">{formatCurrency(result.finalValue)}</dd>
        </div>
        <div>
          <dt className="text-slate-500">Total investment</dt>
          <dd className="text-base font-semibold text-slate-900">{formatCurrency(result.totalInvestment)}</dd>
        </div>
      </dl>
    );
  }
  if (calculator === "SWP") {
    const result = calculateSwp(values as z.infer<typeof swpSchema>);
    return (
      <dl className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <dt className="text-slate-500">Corpus longevity</dt>
          <dd className="text-base font-semibold text-slate-900">{result.schedule.length} months</dd>
        </div>
        <div>
          <dt className="text-slate-500">Total withdrawn</dt>
          <dd className="text-base font-semibold text-slate-900">{formatCurrency(result.totalWithdrawal ?? 0)}</dd>
        </div>
      </dl>
    );
  }
  if (calculator === "FIRE") {
    const result = calculateFire(values as z.infer<typeof fireSchema>);
    return (
      <dl className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <dt className="text-slate-500">Monthly investment</dt>
          <dd className="text-base font-semibold text-slate-900">{formatCurrency(result.monthlyInvestmentRequired)}</dd>
        </div>
        <div>
          <dt className="text-slate-500">Projected monthly income</dt>
          <dd className="text-base font-semibold text-slate-900">{formatCurrency(result.retirementIncome)}</dd>
        </div>
      </dl>
    );
  }
  const result = calculateGoalPlanner(values as z.infer<typeof goalSchema>);
  return (
    <dl className="grid grid-cols-2 gap-4 text-sm">
      <div>
        <dt className="text-slate-500">Projected corpus</dt>
        <dd className="text-base font-semibold text-slate-900">{formatCurrency(result.finalValue)}</dd>
      </div>
      <div>
        <dt className="text-slate-500">Goal gap</dt>
        <dd className="text-base font-semibold text-slate-900">{formatCurrency(result.goalGap)}</dd>
      </div>
    </dl>
  );
}

interface CalculatorCardProps {
  calculator: CalculatorType;
  description: string;
}

export const CalculatorCard = ({ calculator, description }: CalculatorCardProps) => {
  const resolver = (zodResolver as unknown as (schema: unknown) => Resolver<Record<string, number>>)(
    schemaMap[calculator],
  );

  const form = useForm<Record<string, number>>({
    defaultValues: defaultValues[calculator],
    resolver,
  });

  const values = form.watch();
  const computed = useMemo(() => values, [values]);

  return (
    <Card className="flex flex-col gap-4">
      <CardHeader>
        <div>
          <CardTitle>{calculator} calculator</CardTitle>
          <CardDescription>{description}</CardDescription>
        </div>
      </CardHeader>
      <form className="grid grid-cols-2 gap-4" onSubmit={form.handleSubmit(() => undefined)}>
        {Object.entries(defaultValues[calculator]).map(([key]) => (
          <div key={key} className="space-y-2">
            <Label htmlFor={`${calculator}-${key}`}>{key.replace(/([A-Z])/g, " $1")}</Label>
            <Input id={`${calculator}-${key}`} type="number" step="any" {...form.register(key as never)} />
            {form.formState.errors[key as keyof typeof values] && (
              <p className="text-xs text-rose-600">
                {form.formState.errors[key as keyof typeof values]?.message as string}
              </p>
            )}
          </div>
        ))}
      </form>
      <div className="rounded-lg bg-slate-50 p-4">
        <ResultView calculator={calculator} values={computed} />
      </div>
      <div className="flex justify-end">
        <Button type="button" variant="outline" onClick={() => form.reset(defaultValues[calculator])}>
          Reset
        </Button>
      </div>
    </Card>
  );
};
