import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';

const updateSchema = z.object({
  userId: z.string(),
  name: z.string().min(2),
  riskBand: z.enum(['Conservative', 'Balanced', 'Aggressive']).optional(),
  income: z.number().optional(),
  expenses: z.number().optional()
});

export async function POST(request: Request) {
  const payload = updateSchema.parse(await request.json());
  const user = await prisma.user.upsert({
    where: { id: payload.userId },
    update: {
      name: payload.name,
      profile: payload.riskBand
        ? {
            upsert: {
              create: {
                riskBand: payload.riskBand,
                income: payload.income ?? 0,
                expenses: payload.expenses ?? 0,
                answers: {},
                goals: {}
              },
              update: {
                riskBand: payload.riskBand,
                income: payload.income ?? 0,
                expenses: payload.expenses ?? 0
              }
            }
          }
        : undefined
    },
    create: {
      id: payload.userId,
      email: `${payload.userId}@example.com`,
      name: payload.name,
      profile: payload.riskBand
        ? {
            create: {
              riskBand: payload.riskBand,
              income: payload.income ?? 0,
              expenses: payload.expenses ?? 0,
              answers: {},
              goals: {}
            }
          }
        : undefined
    },
    include: { profile: true }
  });

  return NextResponse.json({ user });
}
