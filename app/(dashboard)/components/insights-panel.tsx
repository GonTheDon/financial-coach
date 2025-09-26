'use client';

import useSWR from 'swr';
import { useEffect, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useUserStore } from '@/hooks/use-user-store';
import { DEFAULT_TICKERS } from '@/lib/markets';
import { formatCurrency } from '@/lib/utils';

interface InsightResponse {
  insights: string[];
}

const fetcher = (url: string, body: unknown) =>
  fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  }).then((res) => res.json() as Promise<InsightResponse>);

export default function InsightsPanel() {
  const user = useUserStore();
  const payload = useMemo(
    () => ({
      profile: {
        name: user.name,
        riskBand: String(user.riskBand),
        income: 18_00_000,
        expenses: 9_00_000,
        goals: ['Retirement', 'Travel']
      },
      marketHighlights: DEFAULT_TICKERS.map((label) => ({ label, changePercent: Math.random() * 2 - 1 })),
      calculators: {
        sip: { monthlyInvestment: user.monthlySip, projectedValue: formatCurrency(user.monthlySip * 12 * 10) }
      }
    }),
    [user]
  );

  const { data, mutate, isLoading } = useSWR(['insights', payload], ([, body]) => fetcher('/api/ai/insights', body), {
    revalidateOnFocus: false
  });

  useEffect(() => {
    mutate();
  }, [mutate, payload]);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Recent Insights</CardTitle>
          <CardDescription>AI recommendations tailored to your profile.</CardDescription>
        </div>
        <Button variant="ghost" onClick={() => mutate()}>
          Refresh
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {isLoading && <p className="text-sm text-slate-400">Synthesising insights…</p>}
        {!isLoading && data?.insights?.length ? (
          <ul className="space-y-3">
            {data.insights.map((insight) => (
              <li key={insight} className="rounded-lg border border-slate-800 bg-slate-900/60 p-4 text-sm text-slate-200">
                {insight}
                <details className="mt-2 text-xs text-slate-400">
                  <summary className="cursor-pointer text-brand-400">Why am I seeing this?</summary>
                  Insight considers your declared risk band, SIP progress, and market trend correlations.
                </details>
              </li>
            ))}
          </ul>
        ) : null}
        {!isLoading && !data?.insights?.length && (
          <p className="text-sm text-slate-400">Insights will appear once the AI learns more about you.</p>
        )}
      </CardContent>
    </Card>
  );
}
