export const LANGUAGES = ["es", "fr", "de", "it", "ja", "ko", "zh", "pt", "ru", "en"] as const;
export type Language = (typeof LANGUAGES)[number];

export type Role = "student" | "teacher";
export type MessageStatus = "pending" | "approved" | "flagged";

export interface ChatMessage<L extends Language = Language> {
  id: string;
  author: string;
  role: Role;
  language: L;
  text: string;
  status: MessageStatus;
  createdAt: string;
}

export type NewMessage = Pick<ChatMessage, "text" | "language">;
export type ModerationUpdate = Partial<Pick<ChatMessage, "status" | "text">>;
export type StudentMessage = Omit<ChatMessage, "status">;

// Conditional type
export type MessageViewFor<R extends Role> = R extends "teacher"
  ? ChatMessage & { moderationNote?: string }
  : StudentMessage;

// Type guards
export type FlaggedMessage = ChatMessage & { status: "flagged" };

export const isFlagged = (m: ChatMessage): m is FlaggedMessage => m.status === "flagged";

export const isLanguage = (v: unknown): v is Language =>
  typeof v === "string" && (LANGUAGES as readonly string[]).includes(v);