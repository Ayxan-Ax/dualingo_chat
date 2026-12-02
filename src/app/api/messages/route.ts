import { NextResponse } from "next/server";
import { messageSchema } from "@/schemas/message";
import { containsBlocked } from "@/lib/blocked-words";
import { ContentViolationError, ValidationError } from "@/lib/errors";

export async function POST(request: Request) {
  const result = messageSchema.safeParse(await request.json());

  if (!result.success) {
    const error = new ValidationError(result.error.issues[0]?.message ?? "Yanlış məlumat");
    return NextResponse.json({ ok: false, code: error.code, error: error.message }, { status: 400 });
  }

  const { text, language } = result.data;
  if (containsBlocked(text, language)) {
    const error = new ContentViolationError("Mesajda bloklanmış söz var");
    return NextResponse.json({ ok: false, code: error.code, error: error.message }, { status: 400 });
  }

  return NextResponse.json({ ok: true, message: result.data });
}