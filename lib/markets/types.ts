export interface MarketQuote {
  symbol: string;
  label: string;
  price: number;
  changePercent: number;
  currency: string;
  updatedAt: string;
  source: string;
  extra?: Record<string, unknown>;
}

export interface MarketAdapter {
  id: string;
  supports(symbol: string): boolean;
  fetch(symbols: string[]): Promise<Record<string, MarketQuote>>;
}
