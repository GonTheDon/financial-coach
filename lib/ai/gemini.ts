import { GoogleGenerativeAI } from "@google/generative-ai";
import { env } from "../env";

const apiKey = env.GEMINI_API_KEY;

function getClient() {
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured");
  }
  return new GoogleGenerativeAI(apiKey);
}

export async function runGeminiPrompt(
  prompt: string,
  { model = "gemini-1.5-pro", temperature = 0.6 }: { model?: string; temperature?: number } = {},
) {
  const client = getClient();
  const generativeModel = client.getGenerativeModel({ model, generationConfig: { temperature } });
  const result = await generativeModel.generateContent(prompt);
  return result.response.text() ?? "";
}

export async function runGeminiChat(
  messages: { role: "user" | "model"; content: string }[],
  { model = "gemini-1.5-flash", temperature = 0.4 }: { model?: string; temperature?: number } = {},
) {
  const client = getClient();
  const generativeModel = client.getGenerativeModel({ model, generationConfig: { temperature } });
  const result = await generativeModel.generateContent({
    contents: messages.map((message) => ({
      role: message.role,
      parts: [{ text: message.content }],
    })),
  });
  return result.response.text() ?? "";
}
