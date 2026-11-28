import { NextResponse } from "next/server";
import { messageSchema, BANNED_MESSAGE } from "@/schemas/message";
import { ContentViolationError, ValidationError } from "@/lib/errors";

export async function POST(request: Request) {
  const body: unknown = await request.json();
  const result = messageSchema.safeParse(body);

  if (!result.success) {
    const text = result.error.issues[0]?.message ?? "Yanlış məlumat";
    const error = text === BANNED_MESSAGE ? new ContentViolationError(text) : new ValidationError(text);
    return NextResponse.json({ ok: false, code: error.code, error: error.message }, { status: 400 });
  }

  return NextResponse.json({ ok: true, message: result.data });
}