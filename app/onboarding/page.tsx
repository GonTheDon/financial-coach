'use client';

import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useUserStore } from '@/hooks/use-user-store';

const schema = z.object({
  income: z.coerce.number().min(0),
  expenses: z.coerce.number().min(0),
  dependents: z.coerce.number().min(0),
  goals: z.string().min(3),
  horizon: z.coerce.number().min(1),
  riskComfort: z.enum(['Low', 'Moderate', 'High']),
  constraints: z.string().optional()
});

type FormValues = z.infer<typeof schema>;

const steps = [
  { key: 'income', label: 'What is your annual household income (INR)?' },
  { key: 'expenses', label: 'What are your annual living expenses (INR)?' },
  { key: 'dependents', label: 'How many dependents rely on you financially?' },
  { key: 'goals', label: 'List your top wealth goals.' },
  { key: 'horizon', label: 'What is your primary investment horizon in years?' },
  { key: 'riskComfort', label: 'How comfortable are you with portfolio drawdowns?' },
  { key: 'constraints', label: 'Any constraints or preferences we should honour?' }
] as const;

type Step = (typeof steps)[number]['key'];

export default function OnboardingPage() {
  const router = useRouter();
  const user = useUserStore();
  const [stepIndex, setStepIndex] = useState(0);
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      income: 1800000,
      expenses: 900000,
      dependents: 2,
      goals: 'Retirement at 55, child education, yearly vacations',
      horizon: 15,
      riskComfort: 'Moderate',
      constraints: ''
    }
  });

  const currentStep = steps[stepIndex];

  const goNext = async () => {
    const valid = await form.trigger(currentStep);
    if (!valid) return;
    if (stepIndex < steps.length - 1) {
      setStepIndex((prev) => prev + 1);
    } else {
      const values = form.getValues();
      const riskBand = deriveRiskBand(values);
      await fetch('/api/onboarding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          answers: values,
          computed: {
            income: values.income,
            expenses: values.expenses,
            riskBand
          }
        })
      });
      user.setUser({ riskBand, onboardingComplete: true });
      router.push('/results');
    }
  };

  const goBack = () => {
    if (stepIndex === 0) return;
    setStepIndex((prev) => prev - 1);
  };

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center p-6">
      <Card>
        <CardHeader>
          <CardTitle>AI Onboarding</CardTitle>
          <CardDescription>
            Answer a few questions so EasyWealth AI can tailor its recommendations to you.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <ProgressIndicator current={stepIndex} total={steps.length} />
          <div className="space-y-4">
            <Label htmlFor={currentStep}>{steps[stepIndex].label}</Label>
            {currentStep === 'constraints' || currentStep === 'goals' ? (
              <Controller
                control={form.control}
                name={currentStep}
                render={({ field }) => <Textarea id={currentStep} rows={4} {...field} />}
              />
            ) : currentStep === 'riskComfort' ? (
              <Controller
                control={form.control}
                name="riskComfort"
                render={({ field }) => (
                  <select
                    {...field}
                    id="riskComfort"
                    className="h-10 w-full rounded-md border border-slate-700 bg-slate-950 px-3 text-sm"
                  >
                    <option value="Low">Low</option>
                    <option value="Moderate">Moderate</option>
                    <option value="High">High</option>
                  </select>
                )}
              />
            ) : (
              <Controller
                control={form.control}
                name={currentStep as Step}
                render={({ field, fieldState }) => (
                  <div>
                    <Input id={currentStep} type="number" step="any" {...field} />
                    {fieldState.error && (
                      <p className="mt-1 text-xs text-red-400">{fieldState.error.message}</p>
                    )}
                  </div>
                )}
              />
            )}
          </div>
          <div className="flex items-center justify-between">
            <Button variant="ghost" onClick={goBack} disabled={stepIndex === 0}>
              Back
            </Button>
            <Button onClick={goNext}>{stepIndex === steps.length - 1 ? 'Finish' : 'Next'}</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function deriveRiskBand(values: FormValues) {
  const savingsRate = (values.income - values.expenses) / values.income;
  if (values.riskComfort === 'High' && savingsRate > 0.3) return 'Aggressive';
  if (values.riskComfort === 'Low' || savingsRate < 0.15) return 'Conservative';
  return 'Balanced';
}

function ProgressIndicator({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex items-center gap-2 text-xs text-slate-400">
      {Array.from({ length: total }).map((_, index) => (
        <div
          key={index}
          className={`h-2 flex-1 rounded-full ${index <= current ? 'bg-brand-500' : 'bg-slate-800'}`}
        />
      ))}
      <span className="ml-2 text-slate-300">
        Step {current + 1} of {total}
      </span>
    </div>
  );
}
