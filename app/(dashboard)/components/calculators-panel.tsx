'use client';

import { useState } from 'react';
import { useForm, type UseFormRegister, type UseFormRegisterReturn } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { calculateSip, calculateSwp, calculateFire } from '@/lib/calculators';
import { formatCurrency } from '@/lib/utils';

const sipSchema = z.object({
  monthlyInvestment: z.coerce.number().min(500),
  annualReturnPercent: z.coerce.number().min(1),
  durationYears: z.coerce.number().min(1)
});

type SipForm = z.infer<typeof sipSchema>;

const swpSchema = z.object({
  startingCorpus: z.coerce.number().min(0),
  monthlyWithdrawal: z.coerce.number().min(0),
  annualReturnPercent: z.coerce.number().min(0)
});

type SwpForm = z.infer<typeof swpSchema>;

const fireSchema = z.object({
  annualExpenses: z.coerce.number().min(0),
  inflationPercent: z.coerce.number().min(0),
  expectedReturnPercent: z.coerce.number().min(1),
  safeWithdrawalRatePercent: z.coerce.number().min(1),
  yearsToFire: z.coerce.number().min(1),
  currentCorpus: z.coerce.number().min(0)
});

type FireForm = z.infer<typeof fireSchema>;

export default function CalculatorsPanel() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      <SipCard />
      <SwpCard />
      <FireCard />
    </div>
  );
}

function SipCard() {
  const form = useForm<SipForm>({
    resolver: zodResolver(sipSchema),
    defaultValues: { monthlyInvestment: 15000, annualReturnPercent: 12, durationYears: 15 }
  });
  const [result, setResult] = useState<{ totalInvested: number; maturityValue: number } | null>(null);

  const onSubmit = form.handleSubmit((values) => {
    const output = calculateSip(values);
    setResult({ totalInvested: output.totalInvested, maturityValue: output.maturityValue });
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>SIP Calculator</CardTitle>
        <CardDescription>Project corpus from monthly investments.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <form onSubmit={onSubmit} className="space-y-3">
          <Field label="Monthly Investment" field="monthlyInvestment" register={form.register} />
          <Field label="Expected Return %" field="annualReturnPercent" register={form.register} />
          <Field label="Years" field="durationYears" register={form.register} />
          <Button type="submit" className="w-full">
            Calculate
          </Button>
        </form>
        {result && (
          <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3 text-sm text-slate-200">
            <p>Total Invested: {formatCurrency(result.totalInvested)}</p>
            <p>Maturity Value: {formatCurrency(result.maturityValue)}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function SwpCard() {
  const form = useForm<SwpForm>({
    resolver: zodResolver(swpSchema),
    defaultValues: { startingCorpus: 5000000, monthlyWithdrawal: 30000, annualReturnPercent: 7 }
  });
  const [result, setResult] = useState<{ monthsLasted: number } | null>(null);

  const onSubmit = form.handleSubmit((values) => {
    const output = calculateSwp(values);
    setResult({ monthsLasted: output.monthsLasted });
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>SWP Planner</CardTitle>
        <CardDescription>Estimate how long withdrawals can sustain your corpus.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <form onSubmit={onSubmit} className="space-y-3">
          <Field label="Starting Corpus" field="startingCorpus" register={form.register} />
          <Field label="Monthly Withdrawal" field="monthlyWithdrawal" register={form.register} />
          <Field label="Expected Return %" field="annualReturnPercent" register={form.register} />
          <Button type="submit" className="w-full">
            Calculate
          </Button>
        </form>
        {result && (
          <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3 text-sm text-slate-200">
            <p>Corpus lasts for {result.monthsLasted} months ({(result.monthsLasted / 12).toFixed(1)} years).</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function FireCard() {
  const form = useForm<FireForm>({
    resolver: zodResolver(fireSchema),
    defaultValues: {
      annualExpenses: 900000,
      inflationPercent: 5,
      expectedReturnPercent: 10,
      safeWithdrawalRatePercent: 3.5,
      yearsToFire: 15,
      currentCorpus: 1500000
    }
  });
  const [result, setResult] = useState<{ targetCorpus: number; monthlyInvestmentRequired: number } | null>(null);

  const onSubmit = form.handleSubmit((values) => {
    const output = calculateFire(values);
    setResult(output);
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>FIRE Planner</CardTitle>
        <CardDescription>Plan for financial independence in INR.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <form onSubmit={onSubmit} className="space-y-3">
          <Field label="Annual Expenses" field="annualExpenses" register={form.register} />
          <Field label="Inflation %" field="inflationPercent" register={form.register} />
          <Field label="Return %" field="expectedReturnPercent" register={form.register} />
          <Field label="SWR %" field="safeWithdrawalRatePercent" register={form.register} />
          <Field label="Years to FIRE" field="yearsToFire" register={form.register} />
          <Field label="Current Corpus" field="currentCorpus" register={form.register} />
          <Button type="submit" className="w-full">
            Calculate
          </Button>
        </form>
        {result && (
          <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3 text-sm text-slate-200">
            <p>Target Corpus: {formatCurrency(result.targetCorpus)}</p>
            <p>Monthly Investment Needed: {formatCurrency(result.monthlyInvestmentRequired)}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

interface FieldProps {
  label: string;
  field: keyof SipForm | keyof SwpForm | keyof FireForm | string;
  register: UseFormRegister<SipForm> | UseFormRegister<SwpForm> | UseFormRegister<FireForm> | ((name: string) => UseFormRegisterReturn);
}

function Field({ label, field, register }: FieldProps) {
  const bind = (typeof register === 'function' ? register : (register as UseFormRegister<SipForm | SwpForm | FireForm>))(field as never);
  return (
    <div className="space-y-1">
      <Label htmlFor={field}>{label}</Label>
      <Input id={field} type="number" step="any" {...bind} />
    </div>
  );
}
