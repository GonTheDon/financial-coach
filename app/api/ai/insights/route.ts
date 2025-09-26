import { NextResponse } from 'next/server';
import { z } from 'zod';
import { generateInsights } from '@/lib/ai';

const schema = z.object({
  profile: z.object({
    name: z.string(),
    riskBand: z.string(),
    income: z.number(),
    expenses: z.number(),
    goals: z.array(z.string())
  }),
  marketHighlights: z.array(z.object({ label: z.string(), changePercent: z.number() })),
  calculators: z.record(z.any())
});

export async function POST(request: Request) {
  const json = await request.json();
  const payload = schema.parse(json);
  const insights = await generateInsights(payload);
  return NextResponse.json({ insights });
}
