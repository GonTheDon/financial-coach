import { MarketDataAdapter, MarketQuote } from "../types";

const fallbackPrices: Record<string, MarketQuote> = {
  NIFTY50: {
    symbol: "NIFTY50",
    name: "NIFTY 50",
    type: "index",
    price: 22000,
    change24h: 0.5,
    currency: "INR",
    updatedAt: new Date().toISOString(),
    source: "mock",
  },
  SENSEX: {
    symbol: "SENSEX",
    name: "BSE SENSEX",
    type: "index",
    price: 72000,
    change24h: 0.4,
    currency: "INR",
    updatedAt: new Date().toISOString(),
    source: "mock",
  },
  GOLD: {
    symbol: "GOLD",
    name: "Gold (24K per 10g)",
    type: "commodity",
    price: 63000,
    change24h: 0.1,
    currency: "INR",
    updatedAt: new Date().toISOString(),
    source: "mock",
  },
};

export class MockAdapter implements MarketDataAdapter {
  readonly name = "Mock";

  async fetchQuotes(symbols: string[]): Promise<MarketQuote[]> {
    return symbols.map((symbol) => fallbackPrices[symbol] ?? {
      symbol,
      name: symbol,
      type: "index",
      price: 0,
      change24h: 0,
      currency: "INR",
      updatedAt: new Date().toISOString(),
      source: "mock",
    });
  }
}

export const mockAdapter = new MockAdapter();
