import { generateText, streamText } from "ai";
import { google } from "@ai-sdk/google";

function getModel() {
  const modelName = process.env.GEMINI_MODEL;
  if (!modelName) throw new Error("GEMINI_MODEL .env.local-da yoxdur");
  return google(modelName);
}

export async function askLLM(prompt: string, system?: string): Promise<string> {
  const { text } = await generateText({ model: getModel(), system, prompt });
  return text;
}

export function streamLLM(prompt: string, system?: string, signal?: AbortSignal) {
  return streamText({
    model: getModel(),
    system,
    prompt,
    abortSignal: signal,
    onError: ({ error }) => console.error("AI stream xətası:", error),
  });
}