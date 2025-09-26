import { NextResponse } from 'next/server';
import { fetchQuotes } from '@/lib/markets';

export async function GET(_: Request, { params }: { params: { slug: string } }) {
  const slug = params.slug;
  const quotes = await fetchQuotes([slug]);
  const quote = quotes[slug];
  return NextResponse.json({ quote });
}
