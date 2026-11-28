import React, { ReactNode } from "react";
import type { ChatMessage , Language } from "@/types/chat";

interface MessageProps<L extends Language>{
    message: ChatMessage<L>;
    renderText?: (Text:string , Language: L) => ReactNode
}

export function Message<L extends Language>({ message, renderText }: MessageProps<L>) {
  const isTeacher = message.role === "teacher";
  return (
    <div className={`rounded-lg p-3 ${isTeacher ? "bg-green-100" : "bg-gray-100"}`}>
      <p className="text-sm font-semibold">
        {message.author} <span className="text-xs text-gray-500">({message.language})</span>
      </p>
      <p>{renderText ? renderText(message.text, message.language) : message.text}</p>
    </div>
  );
}