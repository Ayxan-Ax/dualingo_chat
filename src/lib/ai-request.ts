import { z } from "zod";
import { TASKS, LEVELS } from "@/lib/prompts";
import { messageSchema } from "@/schemas/message";

export const aiRequestSchema = z.object({
  task: z.enum(TASKS),
  text: z.string().trim().min(1).max(300),
  language: messageSchema.shape.language,
  level: z.enum(LEVELS),
});