import { GoogleGenerativeAI } from '@google/generative-ai';
import { env } from '@/lib/env';

const client = env.GEMINI_API_KEY ? new GoogleGenerativeAI(env.GEMINI_API_KEY) : null;

export type InsightPrompt = {
  profile: {
    name: string;
    riskBand: string;
    income: number;
    expenses: number;
    goals: string[];
  };
  marketHighlights: Array<{ label: string; changePercent: number }>;
  calculators: Record<string, unknown>;
};

export async function generateInsights(prompt: InsightPrompt): Promise<string[]> {
  if (!client) {
    return [
      'Connect your Gemini API key to unlock personalised, real-time insights tailored to your profile.',
      'Meanwhile, keep contributing to your SIP and revisit your goal plan quarterly.'
    ];
  }

  const model = client.getGenerativeModel({ model: 'gemini-1.5-pro-latest' });
  const systemPrompt = `You are EasyWealth AI, a SEBI-compliant virtual financial coach for Indian investors. Produce concise, responsible insights.`;
  const userPrompt = JSON.stringify(prompt);

  const response = await model.generateContent([systemPrompt, userPrompt]);
  const text = response.response.text();
  return text
    .split(/\n+/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .slice(0, 3);
}

export async function askQuickQuestion(question: string, context: Record<string, unknown>) {
  if (!client) {
    return 'AI assistant is offline. Provide a GEMINI_API_KEY to enable personalised responses.';
  }
  const model = client.getGenerativeModel({ model: 'gemini-1.5-flash' });
  const response = await model.generateContent([
    'You are a fiduciary financial planning assistant for Indian investors. Provide practical, conservative guidance.',
    `Context: ${JSON.stringify(context)}`,
    `Question: ${question}`
  ]);
  return response.response.text();
}
