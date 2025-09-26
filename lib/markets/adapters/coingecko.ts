import { MarketDataAdapter, MarketQuote } from "../types";

const coinMap: Record<string, { id: string; name: string; currency?: string }> = {
  BTCUSD: { id: "bitcoin", name: "Bitcoin", currency: "USD" },
  ETHUSD: { id: "ethereum", name: "Ethereum", currency: "USD" },
};

export class CoinGeckoAdapter implements MarketDataAdapter {
  readonly name = "CoinGecko";

  async fetchQuotes(symbols: string[]): Promise<MarketQuote[]> {
    const coins = symbols
      .map((symbol) => ({ symbol, config: coinMap[symbol] }))
      .filter((item): item is { symbol: string; config: (typeof coinMap)[string] } => Boolean(item.config));

    if (coins.length === 0) {
      return [];
    }

    const params = new URLSearchParams({
      ids: coins.map((item) => item.config.id).join(","),
      vs_currencies: "usd,inr",
      include_24hr_change: "true",
    });

    const response = await fetch(`https://api.coingecko.com/api/v3/simple/price?${params.toString()}`, {
      headers: { Accept: "application/json" },
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`CoinGecko error ${response.status}`);
    }

    const json = (await response.json()) as Record<
      string,
      { usd?: number; inr?: number; usd_24h_change?: number; last_updated_at?: number }
    >;

    const now = new Date();

    return coins.map(({ symbol, config }) => {
      const quote = json[config.id];
      return {
        symbol,
        name: config.name,
        type: "crypto",
        price: quote?.inr ?? quote?.usd ?? 0,
        change24h: quote?.usd_24h_change,
        updatedAt: quote?.last_updated_at
          ? new Date(quote.last_updated_at * 1000).toISOString()
          : now.toISOString(),
        currency: quote?.inr ? "INR" : config.currency ?? "USD",
        source: "coingecko",
      } satisfies MarketQuote;
    });
  }
}

export const coinGeckoAdapter = new CoinGeckoAdapter();
