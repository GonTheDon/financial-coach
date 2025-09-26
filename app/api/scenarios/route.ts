import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';

const schema = z.object({
  userId: z.string(),
  inputs: z.record(z.any()),
  outputs: z.record(z.any())
});

export async function POST(request: Request) {
  const payload = schema.parse(await request.json());
  const scenario = await prisma.scenario.create({
    data: {
      userId: payload.userId,
      inputs: payload.inputs,
      outputs: payload.outputs
    }
  });
  return NextResponse.json({ scenario });
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId');
  if (!userId) {
    return NextResponse.json({ error: 'userId required' }, { status: 400 });
  }
  const scenarios = await prisma.scenario.findMany({ where: { userId }, orderBy: { createdAt: 'desc' } });
  return NextResponse.json({ scenarios });
}
