import { NextResponse } from "next/server";
import { z } from "zod";
import { runGeminiPrompt } from "../../../../lib/ai/gemini";
import { env } from "../../../../lib/env";

const schema = z.object({
  income: z.number(),
  expenses: z.number(),
  dependents: z.number(),
  goals: z.string(),
  horizon: z.number(),
  drawdownTolerance: z.string(),
  riskComfort: z.string(),
  notes: z.string().optional(),
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const prompt = `You are EasyWealth AI, an Indian financial planning copilot. Interpret the following intake:
Income: ₹${parsed.data.income}
Expenses: ₹${parsed.data.expenses}
Dependents: ${parsed.data.dependents}
Goals: ${parsed.data.goals}
Horizon: ${parsed.data.horizon} years
Drawdown tolerance: ${parsed.data.drawdownTolerance}
Risk comfort: ${parsed.data.riskComfort}
Notes: ${parsed.data.notes ?? "None"}

Respond with two short paragraphs. First, summarise the persona (cashflow resilience, goal tension, liquidity). Second, recommend the top 3 actions (each within 18 words, punchy). Keep it conversational yet authoritative.`;

  if (!env.GEMINI_API_KEY) {
    return NextResponse.json({
      summary: "Emergency fallback: Increase SIPs gradually and hold 6 months expenses in liquid funds.",
      recommendation: "Add gold SIPs, raise term cover, and earmark surplus for children's education bucket.",
    });
  }

  try {
    const text = await runGeminiPrompt(prompt, { model: "gemini-1.5-pro", temperature: 0.4 });
    const [summary, recommendation] = text.split(/\n\n/);
    return NextResponse.json({ summary: summary ?? text, recommendation: recommendation ?? "" });
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 500 });
  }
}
