import { notFound } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/utils';

async function getQuote(slug: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ''}/api/markets/${slug}`, {
    cache: 'no-store'
  });
  if (!res.ok) {
    return null;
  }
  const data = await res.json();
  return data.quote as {
    label: string;
    price: number;
    changePercent: number;
    currency: string;
    updatedAt: string;
    source: string;
  };
}

export default async function MarketDetailPage({ params }: { params: { slug: string } }) {
  const quote = await getQuote(params.slug);
  if (!quote) return notFound();

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 p-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl text-white">{quote.label}</CardTitle>
          <CardDescription>Source: {quote.source}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <p className="text-sm uppercase text-slate-400">Last price</p>
              <p className="text-3xl font-semibold text-white">
                {quote.currency === 'INR' ? formatCurrency(quote.price) : `${quote.currency} ${quote.price.toFixed(2)}`}
              </p>
              <p className={`text-sm ${quote.changePercent >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                {quote.changePercent.toFixed(2)}% today
              </p>
              <p className="text-xs text-slate-500">Updated {new Date(quote.updatedAt).toLocaleString('en-IN')}</p>
            </div>
            <div className="space-y-2 text-sm text-slate-300">
              <p>
                EasyWealth AI summary: {quote.label} currently trades near {quote.currency === 'INR' ? formatCurrency(quote.price) : `${quote.currency} ${quote.price.toFixed(2)}`}. Maintain exposure in line with your strategic asset allocation. Use dips to rebalance if underweight.
              </p>
              <Button variant="secondary" asChild>
                <a href="/results">See portfolio impact</a>
              </Button>
              <Button variant="ghost" asChild>
                <a href="/settings">Add to watchlist</a>
              </Button>
            </div>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-xs text-slate-400">
            <p>
              Charts and advanced analytics integrate with NSE/BSE & CoinGecko APIs. Provide your market data keys in the
              environment variables to unlock real-time depth, candlesticks, and sector mappings.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
