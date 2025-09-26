import { CoinGeckoAdapter } from './coingecko';
import { CommodityAdapter } from './commodities';
import { NseAdapter } from './nse';
import type { MarketAdapter, MarketQuote } from './types';

const adapters: MarketAdapter[] = [new NseAdapter(), new CommodityAdapter(), new CoinGeckoAdapter()];

export async function fetchQuotes(symbols: string[]): Promise<Record<string, MarketQuote>> {
  const remaining = new Set(symbols);
  const results: Record<string, MarketQuote> = {};

  for (const adapter of adapters) {
    const supported = symbols.filter((symbol) => adapter.supports(symbol) && remaining.has(symbol));
    if (supported.length === 0) continue;
    const adapterResults = await adapter.fetch(supported);
    for (const symbol of Object.keys(adapterResults)) {
      results[symbol] = adapterResults[symbol];
      remaining.delete(symbol);
    }
  }

  for (const symbol of remaining) {
    results[symbol] = {
      symbol,
      label: symbol.toUpperCase(),
      price: 0,
      changePercent: 0,
      currency: 'INR',
      updatedAt: new Date().toISOString(),
      source: 'unavailable'
    };
  }

  return results;
}

export const DEFAULT_TICKERS = [
  'nifty-50',
  'sensex',
  'gold',
  'silver',
  'usd-inr',
  'btc-usd',
  'eth-usd'
];
