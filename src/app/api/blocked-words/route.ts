import { NextResponse } from "next/server";
import { z } from "zod";
import { isTeacher } from "@/lib/teacher";
import { addBlocked, removeBlocked, getBlocked } from "@/lib/blocked-words";
import { messageSchema } from "@/schemas/message";

const wordSchema = z.object({
  language: messageSchema.shape.language,
  word: z.string().trim().min(1).max(50),
});

const denied = () => NextResponse.json({ ok: false, error: "Yalnız müəllim" }, { status: 403 });
const bad = () => NextResponse.json({ ok: false, error: "Yanlış məlumat" }, { status: 400 });

export async function GET(req: Request) {
  if (!isTeacher(req)) return denied();
  return NextResponse.json({ ok: true, words: getBlocked() });
}

export async function POST(req: Request) {
  if (!isTeacher(req)) return denied();
  const parsed = wordSchema.safeParse(await req.json());
  if (!parsed.success) return bad();
  addBlocked(parsed.data.language, parsed.data.word);
  return NextResponse.json({ ok: true, words: getBlocked() });
}

export async function DELETE(req: Request) {
  if (!isTeacher(req)) return denied();
  const parsed = wordSchema.safeParse(await req.json());
  if (!parsed.success) return bad();
  removeBlocked(parsed.data.language, parsed.data.word);
  return NextResponse.json({ ok: true, words: getBlocked() });
}