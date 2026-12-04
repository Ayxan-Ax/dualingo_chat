import { NextResponse } from "next/server";
import { askLLM } from "@/lib/llm";
import { buildPrompt, SYSTEM_PROMPT } from "@/lib/prompts";
import { aiRequestSchema } from "@/lib/ai-request";
import { containsBlocked } from "@/lib/blocked-words";

const fail = (error: string, status: number) =>
  NextResponse.json({ ok: false, error }, { status });

export async function POST(request: Request) {
  const parsed = aiRequestSchema.safeParse(await request.json());
  if (!parsed.success) return fail("Yanlış sorğu", 400);

  const { task, text, language, level } = parsed.data;
  if (containsBlocked(text, language)) return fail("Sorğuda bloklanmış söz var", 400);

  try {
    const answer = await askLLM(buildPrompt(task, text, language, level), SYSTEM_PROMPT);
    if (!answer.trim()) return fail("AI boş cavab verdi", 502);
    if (containsBlocked(answer, language)) return fail("Cavab təhlükəsizlik filtrindən keçmədi", 422);
    return NextResponse.json({ ok: true, text: answer });
  } catch (error) {
    console.error("AI xətası:", error);
    return fail("AI hazırda əlçatan deyil", 502);
  }
}