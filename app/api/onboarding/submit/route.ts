import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "../../../../lib/prisma";

const schema = z.object({
  income: z.number().min(0),
  expenses: z.number().min(0),
  dependents: z.number().min(0),
  goals: z.string().min(3),
  horizon: z.number().min(1),
  drawdownTolerance: z.enum(["Low", "Medium", "High"]),
  riskComfort: z.enum(["Conservative", "Balanced", "Aggressive"]),
  notes: z.string().optional(),
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const user = await prisma.user.upsert({
    where: { email: "demo@easywealth.ai" },
    update: {
      name: "Demo User",
      profile: {
        upsert: {
          create: {
            income: parsed.data.income,
            expenses: parsed.data.expenses,
            goals: { primary: parsed.data.goals },
            answers: parsed.data,
            riskBand: parsed.data.riskComfort,
          },
          update: {
            income: parsed.data.income,
            expenses: parsed.data.expenses,
            goals: { primary: parsed.data.goals },
            answers: parsed.data,
            riskBand: parsed.data.riskComfort,
          },
        },
      },
    },
    create: {
      email: "demo@easywealth.ai",
      name: "Demo User",
      profile: {
        create: {
          income: parsed.data.income,
          expenses: parsed.data.expenses,
          goals: { primary: parsed.data.goals },
          answers: parsed.data,
          riskBand: parsed.data.riskComfort,
        },
      },
    },
    include: { profile: true },
  });

  return NextResponse.json({ success: true, user });
}
