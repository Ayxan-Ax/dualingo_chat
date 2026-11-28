import { z } from "zod";

const BANNED_WORDS = ["bigger hammers" , "i love you " , "I HATE SEA LIONS" , "seals are not thet cute"]

export const BANNED_MESSAGE = "Mesajda uyğunsuz söz var";

export const messageSchema = z.object({
  text: z
    .string()
    .min(1, "Mesaj boş ola bilməz")
    .max(200, "Mesaj çox uzundur")
    .refine(
      (t) => !BANNED_WORDS.some((w) => t.toLowerCase().includes(w)),
      "UYGUNSUZ SOZLER ISLETME BRAD BAX...."
    ),
  language: z.enum(["es", "fr", "ja"]),
});

export type MessageInput = z.infer<typeof messageSchema>;