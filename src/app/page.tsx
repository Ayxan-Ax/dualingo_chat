import { MessageList } from "@/components/chat/MessageList";
import type { ChatMessage } from "@/types/chat";

const messages: ChatMessage[] = [
  { id: "1", author: "Maria", role: "teacher", language: "es", text: "¡Hola, clase!", status: "approved", createdAt: "2026-11-28T10:00:00Z" },
  { id: "2", author: "Aykhan", role: "student", language: "es", text: "Hola, profesora!", status: "approved", createdAt: "2026-11-28T10:01:00Z" },
  { id: "3", author: "Test", role: "student", language: "fr", text: "flagged nümunə", status: "flagged", createdAt: "2026-11-28T10:02:00Z" },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-xl p-6">
      <MessageList messages={messages} />
    </main>
  );
}