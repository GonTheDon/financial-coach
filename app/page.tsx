import { Suspense } from "react";
import { CalculatorCard } from "../components/dashboard/calculator-card";
import { Insights } from "../components/dashboard/insights";
import { NotificationsPanel } from "../components/dashboard/notifications";
import { Header } from "../components/layout/header";
import { Sidebar } from "../components/layout/sidebar";
import { fetchMarketQuotes } from "../lib/markets/service";
import { prisma } from "../lib/prisma";
import { buildRecommendation } from "../lib/recommendations";
import { formatCurrency } from "../lib/utils";

async function getDashboardData() {
  const [quotes, user] = await Promise.all([
    fetchMarketQuotes(),
    prisma.user.findFirst({
      include: { profile: true, insights: { orderBy: { createdAt: "desc" }, take: 5 } },
    }),
  ]);

  const demoUser =
    user ?? {
      id: "demo",
      name: "Aisha Kapoor",
      email: "aisha@easywealth.ai",
      createdAt: new Date(),
      updatedAt: new Date(),
      profile: {
        userId: "demo",
        id: "demo-profile",
        income: 1800000,
        expenses: 900000,
        goals: {},
        answers: {},
        riskBand: "Balanced" as const,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      insights: [],
    };

  const recommendation = buildRecommendation({
    riskBand: demoUser.profile?.riskBand ?? "Balanced",
    monthlySavings: (demoUser.profile?.income ?? 0 - (demoUser.profile?.expenses ?? 0)) / 12,
    horizonYears: 15,
  });

  const insights =
    user?.insights.map((insight) => ({
      id: insight.id,
      title: insight.title,
      body: insight.body,
      rationale: Array.isArray(insight.tags) ? insight.tags.join(", ") : JSON.stringify(insight.tags),
    })) ??
    [
      {
        id: "goal",
        title: "Boost equity SIP by ₹5,000",
        body: "Market breadth and your savings rate allow a marginal increase in equity SIPs without breaching risk limits.",
        rationale: recommendation.rationale,
      },
      {
        id: "gold",
        title: "Top up sovereign gold bonds",
        body: "Gold allocation is below the 7% floor. Adding ₹2,000/month smooths drawdowns when equities correct.",
        rationale: "Helps maintain diversification per your balanced profile.",
      },
    ];

  return { quotes, user: demoUser, recommendation, insights };
}

export default async function DashboardPage() {
  const { quotes, user, recommendation, insights } = await getDashboardData();
  const fireProgress = Math.min(1, (user.profile?.income ?? 0) / 2400000);

  return (
    <div className="flex gap-6">
      <Sidebar quotes={quotes} />
      <main className="flex-1 space-y-6">
        <Header userName={user.name} riskBand={user.profile?.riskBand ?? "Balanced"} fireProgress={fireProgress} />
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <CalculatorCard calculator="SIP" description="Plan compounding for your monthly investments." />
              <CalculatorCard calculator="SWP" description="Simulate withdrawals to sustain retirement income." />
              <CalculatorCard calculator="FIRE" description="Reverse engineer your financial independence target." />
              <CalculatorCard calculator="Goal" description="Measure progress towards major life goals." />
            </div>
            <Suspense fallback={<p>Loading insights…</p>}>
              <Insights insights={insights} />
            </Suspense>
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-900">Suggested allocation</h2>
              <p className="mt-1 text-sm text-slate-600">{recommendation.rationale}</p>
              <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                {recommendation.allocation.map((item) => (
                  <div key={item.asset} className="rounded-lg bg-slate-50 p-3">
                    <p className="font-medium text-slate-800">{item.asset}</p>
                    <p className="text-xs text-slate-500">{(item.weight * 100).toFixed(1)}% of portfolio</p>
                  </div>
                ))}
              </div>
              <ul className="mt-4 list-disc space-y-1 pl-4 text-sm text-slate-600">
                {recommendation.nextSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-slate-500">
                Savings buffer: {formatCurrency(Math.max(0, (user.profile?.income ?? 0) - (user.profile?.expenses ?? 0)) / 12)} per
                month
              </p>
            </section>
          </div>
          <div className="space-y-6">
            <NotificationsPanel />
          </div>
        </section>
      </main>
    </div>
  );
}
