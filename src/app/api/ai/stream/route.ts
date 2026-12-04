    import { NextResponse } from "next/server";
import { streamLLM } from "@/lib/llm";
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

  const result = streamLLM(buildPrompt(task, text, language, level), SYSTEM_PROMPT, request.signal);
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      let sent = "";
      try {
        for await (const chunk of result.textStream) {
          if (containsBlocked(sent + chunk, language)) {
            controller.enqueue(encoder.encode("\n[Cavab təhlükəsizlik filtrinə görə dayandırıldı]"));
            break;
          }
          sent += chunk;
          controller.enqueue(encoder.encode(chunk));
        }
      } catch (error) {
        console.error("Stream xətası:", error);
        controller.enqueue(encoder.encode("\n[AI hazırda əlçatan deyil]"));
      }
      controller.close();
    },
  });

  return new Response(stream, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}