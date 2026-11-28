import type { ChatMessage } from "@/types/chat";
import { isFlagged } from "@/types/chat";
import { Message } from "./Message";

interface MessageListProps<T extends ChatMessage> {
  messages: T[];
  showFlagged?: boolean;
}

export function MessageList<T extends ChatMessage>({ messages, showFlagged = false }: MessageListProps<T>) {
  const visible = showFlagged ? messages : messages.filter((m) => !isFlagged(m));
  return (
    <div className="flex flex-col gap-2">
      {visible.map((m) => (
        <Message key={m.id} message={m} />
      ))}
    </div>
  );
}