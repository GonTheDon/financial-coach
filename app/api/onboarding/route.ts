import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';

const onboardingSchema = z.object({
  userId: z.string().min(1),
  answers: z.record(z.any()),
  computed: z.object({
    income: z.number().nonnegative(),
    expenses: z.number().nonnegative(),
    riskBand: z.enum(['Conservative', 'Balanced', 'Aggressive'])
  })
});

export async function POST(request: Request) {
  const json = await request.json();
  const body = onboardingSchema.parse(json);

  const goals = Array.isArray(body.answers.goals)
    ? body.answers.goals
    : typeof body.answers.goals === 'string'
      ? body.answers.goals.split(',').map((goal: string) => goal.trim()).filter(Boolean)
      : [];

  await prisma.profile.upsert({
    where: { userId: body.userId },
    update: {
      income: body.computed.income,
      expenses: body.computed.expenses,
      riskBand: body.computed.riskBand,
      answers: body.answers,
      goals
    },
    create: {
      userId: body.userId,
      income: body.computed.income,
      expenses: body.computed.expenses,
      riskBand: body.computed.riskBand,
      answers: body.answers,
      goals
    }
  });

  return NextResponse.json({ status: 'ok' });
}
