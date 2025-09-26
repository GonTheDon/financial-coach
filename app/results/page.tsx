import { prisma } from "../../lib/prisma";
import { buildRecommendation } from "../../lib/recommendations";
import { formatCurrency } from "../../lib/utils";

export const metadata = {
  title: "Recommendations | EasyWealth AI",
};

export default async function ResultsPage() {
  const user = await prisma.user.findFirst({ include: { profile: true, scenarios: { take: 5, orderBy: { createdAt: "desc" } } } });
  const profile = user?.profile;
  const recommendation = buildRecommendation({
    riskBand: profile?.riskBand ?? "Balanced",
    monthlySavings: (profile?.income ?? 0 - (profile?.expenses ?? 0)) / 12,
    horizonYears: 15,
  });

  return (
    <div className="space-y-8">
      <div className="space-y-1">
        <h1 className="text-3xl font-semibold text-slate-900">Personalised roadmap</h1>
        <p className="text-sm text-slate-600">AI blends your cashflow, comfort and timelines into an actionable mix.</p>
      </div>
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Target asset mix</h2>
          <div className="mt-4 space-y-3 text-sm">
            {recommendation.allocation.map((item) => (
              <div key={item.asset} className="flex items-center justify-between rounded-lg bg-slate-50 p-3">
                <span className="font-medium text-slate-800">{item.asset}</span>
                <span className="text-slate-500">{(item.weight * 100).toFixed(1)}%</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Why this works</h2>
          <p className="mt-2 whitespace-pre-line text-sm text-slate-700">{recommendation.rationale}</p>
          <ul className="mt-4 list-disc space-y-2 pl-4 text-sm text-slate-600">
            {recommendation.nextSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Saved scenarios</h2>
        <div className="mt-4 grid gap-3 text-sm">
          {user?.scenarios?.map((scenario) => (
            <div key={scenario.id} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <pre className="whitespace-pre-wrap text-xs text-slate-600">{JSON.stringify(scenario.outputs, null, 2)}</pre>
            </div>
          )) ?? <p className="text-sm text-slate-600">No saved scenarios yet.</p>}
        </div>
      </section>
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Financial snapshot</h2>
        <dl className="mt-4 grid grid-cols-2 gap-4 text-sm">
          <div>
            <dt className="text-slate-500">Annual income</dt>
            <dd className="font-semibold text-slate-900">{formatCurrency(profile?.income ?? 0)}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Annual expenses</dt>
            <dd className="font-semibold text-slate-900">{formatCurrency(profile?.expenses ?? 0)}</dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
