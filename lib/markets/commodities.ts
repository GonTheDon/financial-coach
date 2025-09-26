import type { MarketAdapter, MarketQuote } from './types';

const COMMODITIES: Record<string, { label: string; price: number; currency: string }> = {
  gold: { label: 'Gold (24K/10g)', price: 72000, currency: 'INR' },
  silver: { label: 'Silver (1kg)', price: 85000, currency: 'INR' },
  'usd-inr': { label: 'USD/INR', price: 83.2, currency: 'INR' }
};

export class CommodityAdapter implements MarketAdapter {
  id = 'commodities';

  supports(symbol: string): boolean {
    return symbol in COMMODITIES;
  }

  async fetch(symbols: string[]): Promise<Record<string, MarketQuote>> {
    const now = new Date().toISOString();
    const result: Record<string, MarketQuote> = {};
    for (const symbol of symbols) {
      if (!this.supports(symbol)) continue;
      const meta = COMMODITIES[symbol];
      result[symbol] = {
        symbol,
        label: meta.label,
        price: meta.price,
        changePercent: Math.sin(Date.now() / 3.6e6) * 0.2,
        currency: meta.currency,
        updatedAt: now,
        source: 'Mock Commodity'
      };
    }
    return result;
  }
}
