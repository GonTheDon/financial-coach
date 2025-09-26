import { z } from "zod";

type Env = z.infer<typeof schema>;

const schema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  DATABASE_URL: z.string().min(1),
  GEMINI_API_KEY: z.string().optional(),
  NEXT_PUBLIC_APP_NAME: z.string().default("EasyWealth AI"),
  TIMEZONE: z.string().default("Asia/Kolkata"),
  REDIS_URL: z.string().optional(),
});

let cached: Env | null = null;

export function getEnv(): Env {
  if (cached) {
    return cached;
  }
  const parsed = schema.parse({
    NODE_ENV: process.env.NODE_ENV,
    DATABASE_URL: process.env.DATABASE_URL,
    GEMINI_API_KEY: process.env.GEMINI_API_KEY,
    NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME,
    TIMEZONE: process.env.TIMEZONE,
    REDIS_URL: process.env.REDIS_URL,
  });
  cached = parsed;
  return parsed;
}

export const env = getEnv();

export const isProduction = env.NODE_ENV === "production";
