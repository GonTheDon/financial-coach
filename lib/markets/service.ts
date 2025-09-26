import { defaultCache } from "../cache/memory";
import { coinGeckoAdapter } from "./adapters/coingecko";
import { mockAdapter } from "./adapters/mock";
import { nseAdapter } from "./adapters/nse";
import { MarketDataAdapter, MarketDeepDive, MarketQuote } from "./types";

const adapters: MarketDataAdapter[] = [nseAdapter, coinGeckoAdapter];

const fallbackAdapters: MarketDataAdapter[] = [mockAdapter];

const DEFAULT_SYMBOLS = [
  "NIFTY50",
  "SENSEX",
  "NIFTYBANK",
  "GOLD",
  "SILVER",
  "USDINR",
  "BTCUSD",
  "ETHUSD",
];

export async function fetchMarketQuotes(symbols = DEFAULT_SYMBOLS): Promise<MarketQuote[]> {
  const cacheKey = `quotes:${symbols.join(",")}`;
  const cached = defaultCache.get<MarketQuote[]>(cacheKey);
  if (cached) {
    return cached;
  }

  const results: MarketQuote[] = [];

  for (const adapter of adapters) {
    const adapterResults = await adapter.fetchQuotes(symbols);
    results.push(...adapterResults);
  }

  if (results.length === 0) {
    for (const adapter of fallbackAdapters) {
      const adapterResults = await adapter.fetchQuotes(symbols);
      results.push(...adapterResults);
    }
  }

  if (results.length > 0) {
    defaultCache.set(cacheKey, results, 45_000);
  }

  return results;
}

export async function fetchDeepDive(symbol: string): Promise<MarketDeepDive | null> {
  const quotes = await fetchMarketQuotes([symbol]);
  const quote = quotes[0];
  if (!quote) {
    return null;
  }

  // A simple synthetic history curve
  const history = Array.from({ length: 30 }).map((_, index) => ({
    timestamp: new Date(Date.now() - (29 - index) * 24 * 60 * 60 * 1000).toISOString(),
    value: quote.price * (1 + Math.sin(index / 5) * 0.05),
  }));

  return {
    ...quote,
    description: `${quote.name} live snapshot provided by ${quote.source}.`,
    metrics: {
      "24h Change": `${quote.change24h?.toFixed(2) ?? "0.00"}%`,
      Currency: quote.currency ?? "INR",
    },
    history,
  } satisfies MarketDeepDive;
}

export { DEFAULT_SYMBOLS };
