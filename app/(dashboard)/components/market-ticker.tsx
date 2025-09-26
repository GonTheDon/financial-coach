'use client';

import useSWR from 'swr';
import Link from 'next/link';
import { DEFAULT_TICKERS } from '@/lib/markets';
import { cn, formatCurrency } from '@/lib/utils';

interface ApiResponse {
  symbols: string[];
  quotes: Record<string, {
    symbol: string;
    label: string;
    price: number;
    changePercent: number;
    currency: string;
  }>;
}

const fetcher = (url: string) => fetch(url).then((res) => res.json() as Promise<ApiResponse>);

export default function MarketTicker() {
  const { data, error, isLoading } = useSWR<ApiResponse>('/api/markets/ticker?symbols=' + DEFAULT_TICKERS.join(','), fetcher, {
    refreshInterval: 60_000
  });

  if (isLoading) return <div className="text-sm text-slate-400">Fetching quotes…</div>;
  if (error || !data) return <div className="text-sm text-red-400">Unable to load market data.</div>;

  return (
    <div className="flex flex-col gap-2">
      {data.symbols.map((symbol) => {
        const quote = data.quotes[symbol];
        return (
          <Link
            key={symbol}
            href={`/markets/${symbol}`}
            className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-2 transition hover:border-brand-500"
          >
            <div>
              <p className="text-sm font-semibold text-white">{quote.label}</p>
              <p className="text-xs text-slate-400 uppercase">{quote.symbol}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold">{formatQuote(quote.price, quote.currency)}</p>
              <p className={cn('text-xs font-medium', quote.changePercent >= 0 ? 'text-emerald-400' : 'text-red-400')}>
                {quote.changePercent.toFixed(2)}%
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

function formatQuote(price: number, currency: string) {
  if (currency === 'INR') return formatCurrency(price);
  return `${currency} ${price.toFixed(2)}`;
}
