import { messageSchema } from "./message";

console.log(messageSchema.safeParse({ text: "Salam", language: "es" }).success);
console.log(messageSchema.safeParse({ text: "", language: "es" }).success);
console.log(messageSchema.safeParse({ text: "bigger hammers", language: "es" }).success);