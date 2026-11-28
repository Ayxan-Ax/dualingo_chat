'use client'

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { messageSchema ,type MessageInput } from "@/schemas/message"
import { sendMessage } from "@/lib/api";
import { studentMessage, logError } from "@/lib/errors";

export function MessageForm(){
    const [sent ,setSent] = useState("");
    const [ serverError ,setServerError] = useState("")
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<MessageInput>({
    resolver: zodResolver(messageSchema),
    defaultValues: { text: "", language: "es" },
  });

const onSubmit = async (data: MessageInput) => {
  try {
    const message = await sendMessage(data);
    setServerError("");
    setSent(message.text);
    reset();
  } catch (error) {
    logError(error);
    setServerError(studentMessage(error));
  }
};
    return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2">
      <select {...register("language")} className="border p-2 rounded">
        <option value="es">es</option>
        <option value="fr">fr</option>
        <option value="ja">ja</option>
      </select>

      <input {...register("text")} className="border p-2 rounded" placeholder="Mesaj yaz..." />
      {errors.text && <p className="text-red-600 text-sm">{errors.text.message}</p>}

      <button type="submit" className="bg-green-600 text-white p-2 rounded">
        Göndər
      </button>
      {serverError && <p className="text-red-600 text-sm">{serverError}</p>}
      {sent && <p className="text-sm">Göndərildi: {sent}</p>}
    </form>
  );
}