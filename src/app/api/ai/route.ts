import { NextResponse } from "next/server";
import { z } from "zod";
import { askLLM } from "@/lib/llm";
import { buildPrompt, SYSTEM_PROMPT, TASKS, LEVELS } from "@/lib/Prompts";
import { messageSchema } from "@/schemas/message";
import { containsBlocked } from "@/lib/blocked-words";

const bodySchema = z.object({
  task: z.enum(TASKS),
  text: z.string().trim().min(1).max(300),
  language: messageSchema.shape.language,
  level: z.enum(LEVELS),
});

const fail = (error: string, status: number) =>
  NextResponse.json({ ok: false, error }, { status });

export async function POST(request: Request) {
  const parsed = bodySchema.safeParse(await request.json());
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