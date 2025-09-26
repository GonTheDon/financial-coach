'use client';

import useSWR from 'swr';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { calculateSip } from '@/lib/calculators';
import { formatCurrency } from '@/lib/utils';
import { useUserStore } from '@/hooks/use-user-store';

interface ScenarioResponse {
  scenarios: Array<{
    id: string;
    inputs: { sipAmount: number; horizon: number; risk: string };
    outputs: { corpus: number };
  }>;
}

const fetcher = (url: string) => fetch(url).then((res) => res.json() as Promise<ScenarioResponse>);

export default function ScenarioList() {
  const user = useUserStore();
  const [sipAmount, setSipAmount] = useState(user.monthlySip);
  const [horizon, setHorizon] = useState(15);
  const { data, mutate } = useSWR(`/api/scenarios?userId=${user.id}`, fetcher);

  const runScenario = async () => {
    const result = calculateSip({ monthlyInvestment: sipAmount, annualReturnPercent: 12, durationYears: horizon });
    await fetch('/api/scenarios', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: user.id,
        inputs: { sipAmount, horizon, risk: user.riskBand },
        outputs: { corpus: result.maturityValue }
      })
    });
    mutate();
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-3 md:grid-cols-3">
        <div>
          <Label htmlFor="sipAmount">Monthly SIP</Label>
          <Input id="sipAmount" type="number" value={sipAmount} onChange={(e) => setSipAmount(Number(e.target.value))} />
        </div>
        <div>
          <Label htmlFor="horizon">Horizon (years)</Label>
          <Input id="horizon" type="number" value={horizon} onChange={(e) => setHorizon(Number(e.target.value))} />
        </div>
        <div className="flex items-end">
          <Button onClick={runScenario} className="w-full">
            Simulate
          </Button>
        </div>
      </div>
      <div className="space-y-3">
        {data?.scenarios?.map((scenario) => (
          <div key={scenario.id} className="rounded-lg border border-slate-800 bg-slate-900/50 p-4 text-sm text-slate-200">
            <p className="font-semibold text-white">{formatCurrency(scenario.outputs.corpus)} corpus</p>
            <p className="text-slate-400">
              SIP {formatCurrency(scenario.inputs.sipAmount)} · {scenario.inputs.horizon} years · {scenario.inputs.risk} risk
            </p>
          </div>
        ))}
        {!data?.scenarios?.length && <p className="text-sm text-slate-400">Run a simulation to view saved scenarios.</p>}
      </div>
    </div>
  );
}
