'use client';

import Link from 'next/link';
import { Suspense } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useUserStore } from '@/hooks/use-user-store';
import MarketTicker from './components/market-ticker';
import InsightsPanel from './components/insights-panel';
import CalculatorsPanel from './components/calculators-panel';

export default function DashboardPage() {
  return (
    <main className="flex flex-1 flex-col gap-6 p-6 lg:flex-row">
      <aside className="w-full space-y-4 lg:w-64">
        <Card>
          <CardHeader>
            <CardTitle>Live Markets</CardTitle>
            <CardDescription>Real-time overview of your favourite pools.</CardDescription>
          </CardHeader>
          <CardContent>
            <Suspense fallback={<div className="text-sm text-slate-400">Loading ticker…</div>}>
              <MarketTicker />
            </Suspense>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Jump right back into your wealth journey.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <Button asChild variant="secondary">
              <Link href="/onboarding">Update Risk Profile</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/calculators">Open Calculators</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/settings">Account Settings</Link>
            </Button>
          </CardContent>
        </Card>
      </aside>

      <section className="flex-1 space-y-6">
        <HeroHeader />
        <CalculatorsPanel />
        <InsightsPanel />
      </section>

      <section className="w-full max-w-sm space-y-4">
        <NotificationsPanel />
      </section>
    </main>
  );
}

function HeroHeader() {
  const user = useUserStore();
  return (
    <Card className="bg-gradient-to-br from-slate-900 via-slate-900/80 to-slate-950">
      <CardHeader className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <CardTitle className="text-2xl font-bold text-white">Welcome back, {user.name}</CardTitle>
          <CardDescription>
            Risk band: <span className="font-semibold text-brand-400">{user.riskBand}</span> · FIRE progress:{' '}
            <span className="font-semibold text-brand-400">{user.fireProgress}%</span>
          </CardDescription>
        </div>
        <div className="flex gap-3">
          <Button asChild>
            <Link href="/results">View Recommendations</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/markets/nifty-50">Market Deep Dive</Link>
          </Button>
        </div>
      </CardHeader>
    </Card>
  );
}

function NotificationsPanel() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>Stay on top of upcoming events.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 text-sm text-slate-300">
        <div>
          <p className="font-semibold text-white">Rebalance window open</p>
          <p className="text-slate-400">Shift 2% from equity to debt to stay within risk band.</p>
        </div>
        <div>
          <p className="font-semibold text-white">IPO alert</p>
          <p className="text-slate-400">ABC Logistics IPO closes on Friday. Review before applying.</p>
        </div>
        <div>
          <p className="font-semibold text-white">Tax-loss harvesting</p>
          <p className="text-slate-400">Book losses on small-cap fund to offset FY25 gains.</p>
        </div>
      </CardContent>
    </Card>
  );
}
