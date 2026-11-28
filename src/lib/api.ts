import type { MessageInput } from "@/schemas/message";
import { AppError, ContentViolationError, ValidationError } from "@/lib/errors";

type ApiResponse =
  | { ok: true; message: MessageInput }
  | { ok: false; code: string; error: string };

export async function sendMessage(input: MessageInput): Promise<MessageInput> {
  const res = await fetch("/api/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  const data = (await res.json()) as ApiResponse;

  if (data.ok) return data.message;
  if (data.code === "CONTENT_VIOLATION") throw new ContentViolationError(data.error);
  if (data.code === "VALIDATION") throw new ValidationError(data.error);
  throw new AppError(data.error, "SERVER");
}