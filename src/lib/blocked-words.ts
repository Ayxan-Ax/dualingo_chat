import type { MessageInput } from "@/schemas/message";

type Lang = MessageInput["language"];
type Store = Record<Lang, string[]>;

const g = globalThis as unknown as { __blocked?: Store };
g.__blocked ??= { es: [], fr: [], ja: [] };
const store = g.__blocked;

export const getBlocked = () => store;

export function addBlocked(lang: Lang, word: string) {
  const w = word.trim().toLowerCase();
  if (w && !store[lang].includes(w)) store[lang].push(w);
}

export function removeBlocked(lang: Lang, word: string) {
  store[lang] = store[lang].filter((w) => w !== word.toLowerCase());
}

export function containsBlocked(text: string, lang: Lang) {
  const t = text.toLowerCase();
  return store[lang].some((w) => t.includes(w));
}