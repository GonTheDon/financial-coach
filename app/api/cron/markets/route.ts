import { NextResponse } from "next/server";
import { fetchMarketQuotes } from "../../../../lib/markets/service";

export async function GET() {
  try {
    const quotes = await fetchMarketQuotes();
    return NextResponse.json({ success: true, count: quotes.length, refreshedAt: new Date().toISOString() });
  } catch (error) {
    return NextResponse.json({ success: false, error: (error as Error).message }, { status: 500 });
  }
}
