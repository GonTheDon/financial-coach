import { notFound } from "next/navigation";
import { fetchDeepDive } from "../../../lib/markets/service";
import { formatCurrency } from "../../../lib/utils";

const slugMap: Record<string, string> = {
  "nifty-50": "NIFTY50",
  sensex: "SENSEX",
  "niftybank": "NIFTYBANK",
  gold: "GOLD",
  silver: "SILVER",
  "usd-inr": "USDINR",
  "btc-usd": "BTCUSD",
  "eth-usd": "ETHUSD",
};

interface MarketPageProps {
  params: { slug: string };
}

export default async function MarketPage({ params }: MarketPageProps) {
  const symbol = slugMap[params.slug];
  if (!symbol) {
    notFound();
  }

  const deepDive = await fetchDeepDive(symbol);
  if (!deepDive) {
    notFound();
  }

  const history = deepDive.history ?? [];
  const points = history.length > 1
    ? history
        .map((point, index) => {
          const x = (index / (history.length - 1)) * 400;
          const baseline = history[history.length - 1]?.value ?? deepDive.price;
          const y = 200 - (point.value / baseline) * 140;
          return `${x},${Math.max(0, Math.min(200, y))}`;
        })
        .join(" ")
    : "";

  return (
    <div className="space-y-8">
      <header className="space-y-1">
        <p className="text-xs uppercase tracking-wide text-slate-500">Market intelligence</p>
        <h1 className="text-3xl font-semibold text-slate-900">{deepDive.name}</h1>
        <p className="text-sm text-slate-600">Live snapshot from {deepDive.source}</p>
      </header>
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center gap-6">
          <div>
            <p className="text-xs text-slate-500">Last traded</p>
            <p className="text-3xl font-semibold text-slate-900">
              {formatCurrency(deepDive.price, deepDive.currency === "USD" ? "USD" : "INR")}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">24h change</p>
            <p className={`text-xl font-semibold ${Number(deepDive.change24h ?? 0) >= 0 ? "text-emerald-600" : "text-rose-600"}`}>
              {deepDive.change24h?.toFixed(2) ?? "0.00"}%
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Updated</p>
            <p className="text-sm text-slate-700">{new Date(deepDive.updatedAt).toLocaleString("en-IN")}</p>
          </div>
        </div>
      </section>
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Quick narrative</h2>
        <p className="mt-2 text-sm text-slate-700">{deepDive.description}</p>
        <dl className="mt-4 grid grid-cols-2 gap-4 text-sm">
          {deepDive.metrics &&
            Object.entries(deepDive.metrics).map(([label, value]) => (
              <div key={label}>
                <dt className="text-slate-500">{label}</dt>
                <dd className="font-semibold text-slate-900">{value}</dd>
              </div>
            ))}
        </dl>
      </section>
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Price trend</h2>
        <div className="mt-4 h-72 w-full overflow-hidden rounded-xl bg-slate-50">
          <svg viewBox="0 0 400 200" className="h-full w-full">
            <polyline
              fill="none"
              stroke="url(#gradient)"
              strokeWidth="4"
              points={points}
            />
            <defs>
              <linearGradient id="gradient" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" stopColor="#2563eb" />
                <stop offset="100%" stopColor="#22d3ee" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </section>
    </div>
  );
}
