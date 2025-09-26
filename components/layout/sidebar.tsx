import Link from "next/link";
import { DEFAULT_SYMBOLS } from "../../lib/markets/service";
import type { MarketQuote } from "../../lib/markets/types";
import { formatCurrency } from "../../lib/utils";

interface SidebarProps {
  quotes: MarketQuote[];
}

export const Sidebar = ({ quotes }: SidebarProps) => {
  const quoteMap = new Map(quotes.map((quote) => [quote.symbol, quote]));

  return (
    <aside className="sticky top-20 flex h-[calc(100vh-80px)] w-72 flex-col gap-4 overflow-y-auto border-r border-slate-200 bg-white/70 p-4">
      <div>
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Live Markets</h2>
        <div className="mt-3 space-y-2">
          {DEFAULT_SYMBOLS.map((symbol) => {
            const quote = quoteMap.get(symbol);
            return (
              <Link
                key={symbol}
                href={`/markets/${symbol.toLowerCase()}`}
                className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 transition hover:border-brand"
              >
                <div>
                  <p className="text-sm font-medium text-slate-700">{quote?.name ?? symbol}</p>
                  <p className="text-xs text-slate-500">{quote?.source ?? "loading"}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-slate-900">
                    {quote ? formatCurrency(quote.price, quote.currency === "USD" ? "USD" : "INR") : "--"}
                  </p>
                  <p className={`text-xs ${Number(quote?.change24h ?? 0) >= 0 ? "text-emerald-600" : "text-rose-600"}`}>
                    {quote?.change24h ? `${quote.change24h.toFixed(2)}%` : "0.00%"}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
      <div className="mt-auto text-xs text-slate-400">
        <p>Data refreshed every minute. Sources: Yahoo Finance & CoinGecko.</p>
      </div>
    </aside>
  );
};
