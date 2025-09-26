import { NextResponse } from "next/server";
import { fetchMarketQuotes } from "../../../../lib/markets/service";

export const revalidate = 30;

export async function GET() {
  try {
    const quotes = await fetchMarketQuotes();
    return NextResponse.json({ quotes });
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 500 });
  }
}
