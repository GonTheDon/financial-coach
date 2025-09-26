import type { MarketAdapter, MarketQuote } from './types';

const COINGECKO_IDS: Record<string, { id: string; label: string }> = {
  'btc-usd': { id: 'bitcoin', label: 'Bitcoin' },
  'eth-usd': { id: 'ethereum', label: 'Ethereum' }
};

export class CoinGeckoAdapter implements MarketAdapter {
  id = 'coingecko';

  supports(symbol: string): boolean {
    return symbol in COINGECKO_IDS;
  }

  async fetch(symbols: string[]): Promise<Record<string, MarketQuote>> {
    const filtered = symbols.filter((symbol) => this.supports(symbol));
    if (filtered.length === 0) return {};

    const ids = filtered.map((symbol) => COINGECKO_IDS[symbol].id).join(',');
    const url = `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=inr,usd&include_24hr_change=true`;

    try {
      const res = await fetch(url, { next: { revalidate: 30 } });
      if (!res.ok) {
        throw new Error('Failed to fetch CoinGecko data');
      }
      const data = (await res.json()) as Record<string, { inr: number; usd: number; inr_24h_change: number }>;
      const now = new Date().toISOString();
      return Object.fromEntries(
        filtered.map((symbol) => {
          const meta = COINGECKO_IDS[symbol];
          const entry = data[meta.id];
          return [
            symbol,
            {
              symbol,
              label: meta.label,
              price: entry?.inr ?? 0,
              changePercent: entry?.inr_24h_change ?? 0,
              currency: 'INR',
              updatedAt: now,
              source: 'CoinGecko'
            } satisfies MarketQuote
          ];
        })
      );
    } catch (error) {
      console.error('[CoinGeckoAdapter]', error);
      const now = new Date().toISOString();
      return Object.fromEntries(
        filtered.map((symbol) => [
          symbol,
          {
            symbol,
            label: COINGECKO_IDS[symbol].label,
            price: 0,
            changePercent: 0,
            currency: 'INR',
            updatedAt: now,
            source: 'CoinGecko (fallback)',
            extra: { error: 'Unable to fetch live data' }
          } satisfies MarketQuote
        ])
      );
    }
  }
}
