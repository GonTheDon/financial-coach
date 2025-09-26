import type { MarketAdapter, MarketQuote } from './types';

const NSE_SYMBOLS: Record<string, { label: string; index: string }> = {
  'nifty-50': { label: 'NIFTY 50', index: 'NIFTY 50' },
  nifty: { label: 'NIFTY', index: 'NIFTY 50' },
  sensex: { label: 'SENSEX', index: 'SENSEX' }
};

export class NseAdapter implements MarketAdapter {
  id = 'nse';

  supports(symbol: string) {
    return symbol in NSE_SYMBOLS;
  }

  async fetch(symbols: string[]): Promise<Record<string, MarketQuote>> {
    const results: Record<string, MarketQuote> = {};
    const now = new Date().toISOString();

    for (const symbol of symbols) {
      if (!this.supports(symbol)) continue;
      const meta = NSE_SYMBOLS[symbol];
      // Placeholder stub with mock data. Replace with NSE API integration when credentials available.
      const base = symbol === 'sensex' ? 72000 : 22000;
      const change = (Math.sin(Date.now() / 3600000) * 0.5).toFixed(2);
      results[symbol] = {
        symbol,
        label: meta.label,
        price: base + Math.random() * 50,
        changePercent: Number(change),
        currency: 'INR',
        updatedAt: now,
        source: 'Mock NSE'
      };
    }

    return results;
  }
}
