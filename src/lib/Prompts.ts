export const TASKS = [
  "grammar", "translate", "lesson", "practice",
  "assess", "explain", "pronounce", "ask",
] as const;
export const LEVELS = ["beginner", "intermediate", "advanced"] as const;

export type Task = (typeof TASKS)[number];
export type Level = (typeof LEVELS)[number];

const LANG_NAMES = { es: "Spanish", fr: "French", ja: "Japanese" } as const;
type Lang = keyof typeof LANG_NAMES;

export const SYSTEM_PROMPT =
  "You are a friendly language tutor for school students. Keep answers short and safe for children. Never use offensive words.";

export function buildPrompt(task: Task, text: string, language: Lang, level: Level): string {
  const lang = LANG_NAMES[language];
  switch (task) {
    case "grammar":
      return `Correct the grammar of this ${lang} sentence and briefly explain each fix. Level: ${level}.\nSentence: ${text}`;
    case "translate":
      return `Translate this English text into ${lang} and add one short cultural note. Level: ${level}.\nText: ${text}`;
    case "lesson":
      return `Create a ${level} ${lang} mini-lesson about "${text}": 5 vocabulary words with English translations and 2 example sentences.`;
    case "practice":
      return `Write a short ${level} ${lang} conversation about "${text}": 4 lines, each with an English translation.`;
    case "assess":
      return `A student wrote this ${lang} text. Say whether it is beginner, intermediate or advanced, give 2 reasons, and suggest one next step.\nText: ${text}`;
    case "explain":
      return `Explain the grammar and vocabulary of this ${lang} text for a ${level} student. Keep it short.\nText: ${text}`;
    case "pronounce":
      return `Give a simple pronunciation guide for this ${lang} text using easy Latin letters. Mention 1-2 tricky sounds. Level: ${level}.\nText: ${text}`;
    case "ask":
      return `Answer this question about learning ${lang} for a ${level} student, briefly.\nQuestion: ${text}`;
  }
}