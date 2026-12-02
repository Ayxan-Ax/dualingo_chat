"use client";

import { useState } from "react";

type Lang = "es" | "fr" | "ja";
type Words = Record<Lang, string[]>;
type Body = { language: Lang; word: string };

export function TeacherPanel() {
  const [key, setKey] = useState("");
  const [lang, setLang] = useState<Lang>("es");
  const [word, setWord] = useState("");
  const [words, setWords] = useState<Words | null>(null);
  const [error, setError] = useState("");

async function call(method: "GET" | "POST" | "DELETE", body?: Body) {
  try {
    const res = await fetch("/api/blocked-words", {
      method,
      headers: { "Content-Type": "application/json", "x-teacher-key": key },
      body: body ? JSON.stringify(body) : undefined,
    });
    const data = (await res.json()) as { ok: boolean; words?: Words; error?: string };
    if (!data.ok || !data.words) {
      setError(data.error ?? `Xəta (${res.status})`);
      return;
    }
    setError("");
    setWords(data.words);
  } catch {
    setError("Server cavab vermədi və ya cavab JSON deyil. Terminalı yoxla.");
  }
}
  return (
    <section className="mt-8 flex flex-col gap-2 border-t pt-4">
      <h2 className="font-semibold">Müəllim paneli</h2>
      <div className="flex gap-2">
        <input type="password" value={key} onChange={(e) => setKey(e.target.value)}
          placeholder="Müəllim açarı" className="border p-2 rounded flex-1" />
        <button onClick={() => void call("GET")} className="bg-gray-700 text-white px-3 rounded">
          Daxil ol
        </button>
      </div>
      {error && <p className="text-red-600 text-sm">{error}</p>}

      {words && (
        <>
          <div className="flex gap-2">
            <select value={lang} onChange={(e) => setLang(e.target.value as Lang)} className="border p-2 rounded">
              <option value="es">es</option>
              <option value="fr">fr</option>
              <option value="ja">ja</option>
            </select>
            <input value={word} onChange={(e) => setWord(e.target.value)}
              placeholder="Bloklanacaq söz" className="border p-2 rounded flex-1" />
            <button
              onClick={() => { void call("POST", { language: lang, word }); setWord(""); }}
              className="bg-green-600 text-white px-3 rounded"
            >
              Əlavə et
            </button>
          </div>
          <ul className="text-sm">
            {words[lang].map((w) => (
              <li key={w} className="flex justify-between">
                {w}
                <button onClick={() => void call("DELETE", { language: lang, word: w })} className="text-red-600">
                  Sil
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}