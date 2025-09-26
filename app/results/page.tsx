'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useUserStore } from '@/hooks/use-user-store';
import { formatCurrency } from '@/lib/utils';
import ScenarioList from './scenario-list';

const allocation = {
  Conservative: [
    { label: 'Equity India', value: 35 },
    { label: 'Debt', value: 40 },
    { label: 'Gold', value: 15 },
    { label: 'Cash', value: 10 }
  ],
  Balanced: [
    { label: 'Equity India', value: 45 },
    { label: 'Equity US', value: 10 },
    { label: 'Debt', value: 30 },
    { label: 'Gold', value: 10 },
    { label: 'Cash', value: 5 }
  ],
  Aggressive: [
    { label: 'Equity India', value: 55 },
    { label: 'Equity US', value: 15 },
    { label: 'Debt', value: 15 },
    { label: 'Gold', value: 10 },
    { label: 'Alternatives', value: 5 }
  ]
} as const;

export default function ResultsPage() {
  const user = useUserStore();
  const mix = allocation[user.riskBand as keyof typeof allocation] ?? allocation.Balanced;

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 p-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-semibold text-white">Personalised Strategy</CardTitle>
          <CardDescription>
            EasyWealth AI recommends the following allocation based on your risk band and cash-flows.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 md:grid-cols-2">
            <div className="space-y-2">
              <h3 className="text-sm font-semibold uppercase text-slate-400">Target asset mix</h3>
              <ul className="space-y-2">
                {mix.map((item) => (
                  <li key={item.label} className="flex items-center justify-between rounded-lg bg-slate-900/60 p-3 text-sm">
                    <span>{item.label}</span>
                    <Badge variant="outline">{item.value}%</Badge>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-semibold uppercase text-slate-400">Why this works</h3>
              <ul className="list-disc space-y-2 pl-5 text-sm text-slate-300">
                <li>Aligns with your declared {user.riskBand} risk posture.</li>
                <li>Targets a savings rate of 40% to reach FIRE corpus within 15 years.</li>
                <li>Diversifies across domestic equity, offshore exposure, and defensives.</li>
              </ul>
              <Button variant="secondary" className="mt-2" asChild>
                <a href="/calculators">Adjust assumptions</a>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>What-if Simulator</CardTitle>
          <CardDescription>Experiment with SIP amount or risk level to compare outcomes.</CardDescription>
        </CardHeader>
        <CardContent>
          <ScenarioList />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Next Steps</CardTitle>
          <CardDescription>Actions to stay on track this quarter.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2">
          <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4 text-sm text-slate-200">
            <h4 className="font-semibold text-white">Increase SIP by 10%</h4>
            <p>Boost monthly contribution to {formatCurrency(useUserStore.getState().monthlySip * 1.1)} to accelerate corpus.</p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4 text-sm text-slate-200">
            <h4 className="font-semibold text-white">Top-up Emergency Fund</h4>
            <p>Maintain at least 6 months of expenses in liquid funds (~{formatCurrency(450000)}).</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
