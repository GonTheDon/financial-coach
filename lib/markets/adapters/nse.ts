import { MarketDataAdapter, MarketQuote } from "../types";

const yahooMap: Record<string, { yahooSymbol: string; name: string; type: MarketQuote["type"]; currency?: string }> = {
  NIFTY50: { yahooSymbol: "^NSEI", name: "NIFTY 50", type: "index", currency: "INR" },
  NIFTYBANK: { yahooSymbol: "^NSEBANK", name: "NIFTY Bank", type: "index", currency: "INR" },
  SENSEX: { yahooSymbol: "^BSESN", name: "BSE SENSEX", type: "index", currency: "INR" },
  GOLD: { yahooSymbol: "GC=F", name: "Gold Futures", type: "commodity", currency: "USD" },
  SILVER: { yahooSymbol: "SI=F", name: "Silver Futures", type: "commodity", currency: "USD" },
  USDINR: { yahooSymbol: "INR=X", name: "USD/INR", type: "currency", currency: "INR" },
};

async function fetchYahooQuote(symbols: string[]): Promise<MarketQuote[]> {
  const mappedSymbols = symbols
    .map((symbol) => ({ symbol, mapping: yahooMap[symbol] }))
    .filter((item): item is { symbol: string; mapping: (typeof yahooMap)[string] } => Boolean(item.mapping));

  if (mappedSymbols.length === 0) {
    return [];
  }

  const query = mappedSymbols.map((item) => item.mapping.yahooSymbol).join(",");
  const response = await fetch(`https://query1.finance.yahoo.com/v7/finance/quote?symbols=${encodeURIComponent(query)}`, {
    headers: {
      "User-Agent": "Mozilla/5.0 EasyWealthAI",
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch Yahoo Finance quotes: ${response.status}`);
  }

  const json = (await response.json()) as {
    quoteResponse: {
      result: Array<{
        symbol: string;
        regularMarketPrice: number;
        regularMarketChangePercent?: number;
        regularMarketTime: number;
        currency?: string;
      }>;
    };
  };

  const now = new Date();

  return mappedSymbols.map(({ symbol, mapping }) => {
    const quote = json.quoteResponse.result.find((item) => item.symbol === mapping.yahooSymbol);
    return {
      symbol,
      name: mapping.name,
      type: mapping.type,
      price: quote?.regularMarketPrice ?? 0,
      change24h: quote?.regularMarketChangePercent,
      updatedAt: quote?.regularMarketTime
        ? new Date(quote.regularMarketTime * 1000).toISOString()
        : now.toISOString(),
      currency: mapping.currency ?? quote?.currency ?? "INR",
      source: "yahoo-finance",
    } satisfies MarketQuote;
  });
}

export class NseAdapter implements MarketDataAdapter {
  readonly name = "NSE/Yahoo Finance";

  async fetchQuotes(symbols: string[]): Promise<MarketQuote[]> {
    try {
      return await fetchYahooQuote(symbols);
    } catch (error) {
      console.error("NseAdapter error", error);
      return symbols.map((symbol) => ({
        symbol,
        name: yahooMap[symbol]?.name ?? symbol,
        type: yahooMap[symbol]?.type ?? "index",
        price: 0,
        change24h: 0,
        updatedAt: new Date().toISOString(),
        currency: yahooMap[symbol]?.currency ?? "INR",
        source: "fallback",
      } satisfies MarketQuote));
    }
  }
}

export const nseAdapter = new NseAdapter();
