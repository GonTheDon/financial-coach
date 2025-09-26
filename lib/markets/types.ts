export type MarketInstrumentType =
  | "index"
  | "commodity"
  | "currency"
  | "crypto"
  | "stock"
  | "fund";

export interface MarketQuote {
  symbol: string;
  name: string;
  type: MarketInstrumentType;
  price: number;
  change24h?: number;
  currency?: string;
  updatedAt: string;
  source: string;
}

export interface MarketDataAdapter {
  readonly name: string;
  fetchQuotes(symbols: string[]): Promise<MarketQuote[]>;
}

export type MarketDeepDive = MarketQuote & {
  description?: string;
  metrics?: Record<string, string | number>;
  history?: Array<{ timestamp: string; value: number }>;
};
