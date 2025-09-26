import 'server-only';
import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  DATABASE_PROVIDER: z.enum(['sqlite', 'postgresql']).default('sqlite'),
  DATABASE_URL: z.string().min(1),
  GEMINI_API_KEY: z.string().min(1).optional(),
  MARKET_ALPHA_VANTAGE_KEY: z.string().optional(),
  MARKET_TWELVEDATA_KEY: z.string().optional()
});

const parsed = envSchema.safeParse({
  NODE_ENV: process.env.NODE_ENV,
  DATABASE_PROVIDER: process.env.DATABASE_PROVIDER,
  DATABASE_URL: process.env.DATABASE_URL,
  GEMINI_API_KEY: process.env.GEMINI_API_KEY,
  MARKET_ALPHA_VANTAGE_KEY: process.env.MARKET_ALPHA_VANTAGE_KEY,
  MARKET_TWELVEDATA_KEY: process.env.MARKET_TWELVEDATA_KEY
});

if (!parsed.success) {
  console.error('❌ Invalid environment variables', parsed.error.flatten().fieldErrors);
  throw new Error('Invalid environment variables');
}

export const env = parsed.data;
