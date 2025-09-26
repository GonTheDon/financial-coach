import { NextResponse } from 'next/server';
import { fetchQuotes, DEFAULT_TICKERS } from '@/lib/markets';

const CACHE_SECONDS = 60;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const symbols = searchParams.get('symbols')?.split(',').filter(Boolean) ?? DEFAULT_TICKERS;

  const quotes = await fetchQuotes(symbols);

  return NextResponse.json(
    { symbols, quotes },
    {
      headers: {
        'Cache-Control': `public, max-age=${CACHE_SECONDS}`
      }
    }
  );
}
