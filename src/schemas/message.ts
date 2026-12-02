import { z } from "zod";

export const messageSchema = z.object({
  text: z
    .string()
    .min(1, "Mesaj boş ola bilməz")
    .max(200, "Mesaj çox uzundur"),
  language: z.enum(["es", "fr", "ja"]),
});

export type MessageInput = z.infer<typeof messageSchema>;