"use client";

import { useState } from "react";

const TASK_LABELS = {
  grammar: "Qrammatika düzəlt",
  translate: "Tərcümə et",
  lesson: "Mini dərs",
  practice: "Söhbət ssenarisi",
} as const;

type Task = keyof typeof TASK_LABELS;
type Level = "beginner" | "intermediate" | "advanced";
type Lang = "es" | "fr" | "ja";

export function TutorBox() {
  const [task, setTask] = useState<Task>("grammar");
  const [language, setLanguage] = useState<Lang>("es");
  const [level, setLevel] = useState<Level>("beginner");
  const [text, setText] = useState("");
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function ask() {
    setLoading(true);
    setError("");
    setAnswer("");
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task, text, language, level }),
      });
      const data = (await res.json()) as { ok: boolean; text?: string; error?: string };
      if (data.ok && data.text) setAnswer(data.text);
      else setError(data.error ?? "Xəta");
    } catch {
      setError("Server cavab vermədi");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mt-8 flex flex-col gap-2 border-t pt-4">
      <h2 className="font-semibold">AI Tutor</h2>
      <div className="flex gap-2">
        <select value={task} onChange={(e) => setTask(e.target.value as Task)} className="border p-2 rounded text-black 3px bg-white">
          {Object.entries(TASK_LABELS).map(([key, label]) => (
            <option key={key} value={key}>{label}</option>
          ))}
        </select>
        <select value={language} onChange={(e) => setLanguage(e.target.value as Lang)} className="text-black 3px bg-white border p-2 rounded ">
          <option value="es">es</option>
          <option value="fr">fr</option>
          <option value="ja">ja</option>
        </select>
        <select value={level} onChange={(e) => setLevel(e.target.value as Level)} className="border p-2 rounded text-black 3px bg-white">
          <option value="beginner">beginner</option>
          <option value="intermediate">intermediate</option>
          <option value="advanced">advanced</option>
        </select>
      </div>
      <div className="flex gap-2">
        <input value={text} onChange={(e) => setText(e.target.value)}
          placeholder="Cümlə, mətn və ya mövzu yaz"
          className="border p-2 rounded flex-1" />
        <button onClick={() => void ask()} disabled={loading || !text.trim()}
          className="bg-blue-600 text-white px-3 rounded disabled:opacity-50">
          {loading ? "Gözləyin..." : "Soruş"}
        </button>
      </div>
      {error && <p className="text-red-600 text-sm">{error}</p>}
      {answer && <p className="whitespace-pre-wrap rounded bg-green-900 p-3">{answer}</p>}
    </section>
  );
}