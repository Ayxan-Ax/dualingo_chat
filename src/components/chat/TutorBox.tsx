"use client";

import { useRef, useState } from "react";

const TASK_LABELS = {
  grammar: "Qrammatika düzəlt",
  translate: "Tərcümə et",
  lesson: "Mini dərs",
  practice: "Söhbət ssenarisi",
  assess: "Səviyyəmi yoxla",
  explain: "Mətni izah et",
  pronounce: "Tələffüz bələdçisi",
  ask: "Sərbəst sual",
} as const;

const EXAMPLES: Record<Task, string> = {
  grammar: "Yo tengo dos gato",
  translate: "Good morning, how are you?",
  lesson: "food",
  practice: "at the restaurant",
  assess: "Yo soy estudiante y me gusta el fútbol",
  explain: "Me gusta aprender idiomas",
  pronounce: "Bonjour, je m'appelle Anna",
  ask: "When do I use ser and estar?",
};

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
  const controllerRef = useRef<AbortController | null>(null);

  async function ask() {
    const controller = new AbortController();
    controllerRef.current = controller;
    setLoading(true);
    setError("");
    setAnswer("");
    try {
      const res = await fetch("/api/ai/stream", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task, text, language, level }),
        signal: controller.signal,
      });
      if (!res.ok || !res.body) {
        const data = (await res.json()) as { error?: string };
        setError(data.error ?? "Xəta");
        return;
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        setAnswer((prev) => prev + decoder.decode(value, { stream: true }));
      }
    } catch (e) {
      if (!(e instanceof DOMException && e.name === "AbortError")) setError("Server cavab vermədi");
    } finally {
      setLoading(false);
    }
  }

  function stop() {
    controllerRef.current?.abort();
  }

  return (
    <section className="mt-8 flex flex-col gap-2 border-t pt-4">
      <h2 className="font-semibold">AI Tutor</h2>
      <p className="text-xs text-gray-500">
            AI səhv edə bilər, vacib məlumatı müəllimlə yoxla. Yazdığın mətn AI provayderinə göndərilir, şəxsi məlumat yazma.
    </p>
      <div className="flex gap-2">
        <select value={task} onChange={(e) => setTask(e.target.value as Task)} className="border p-2 rounded">
          {Object.entries(TASK_LABELS).map(([key, label]) => (
            <option key={key} value={key}>{label}</option>
          ))}
        </select>
        <select value={language} onChange={(e) => setLanguage(e.target.value as Lang)} className="border p-2 rounded">
          <option value="es">es</option>
          <option value="fr">fr</option>
          <option value="ja">ja</option>
        </select>
        <select value={level} onChange={(e) => setLevel(e.target.value as Level)} className="border p-2 rounded">
          <option value="beginner">beginner</option>
          <option value="intermediate">intermediate</option>
          <option value="advanced">advanced</option>
        </select>
      </div>
      <div className="flex gap-2">
        <input value={text} onChange={(e) => setText(e.target.value)}
          placeholder={`Məs: ${EXAMPLES[task]}`}
          className="border p-2 rounded flex-1" />
        {loading ? (
          <button onClick={stop} className="bg-red-600 text-white px-3 rounded">Dayandır</button>
        ) : (
          <button onClick={() => void ask()} disabled={!text.trim()}
            className="bg-blue-600 text-white px-3 rounded disabled:opacity-50">
            Soruş
          </button>
        )}
      </div>
      {loading && <p className="animate-pulse text-sm text-gray-500">AI yazır...</p>}
      {error && <p className="text-red-600 text-sm">{error}</p>}
      {answer && <p className="whitespace-pre-wrap rounded bg-green-900 p-3">{answer}</p>}
    </section>
  );
}