'use client'

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { messageSchema ,type MessageInput } from "@/schemas/message"

export function MessageForm(){
    const [sent ,setSent] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<MessageInput>({
    resolver: zodResolver(messageSchema),
    defaultValues: { text: "", language: "es" },
  });

  const onSubmit = (data: MessageInput) => {
    setSent(data.text)
    reset()

  }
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

      {sent && <p className="text-sm">Göndərildi: {sent}</p>}
    </form>
  );
}