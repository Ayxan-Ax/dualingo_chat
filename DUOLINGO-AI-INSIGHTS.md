# Duolingo AI Classroom: Insights

## What I Built

I extended the type-safe classroom chat application with an AI tutoring and content assistance system built on Next.js, TypeScript, Zod, and the Vercel AI SDK (`@ai-sdk/google`). Key additions include:

* **Provider Abstraction Layer (`src/lib/llm.ts`)**: Isolates all LLM communication behind `askLLM` and `streamLLM` functions, keeping API keys strictly on the server and allowing provider swaps without changing route handlers or UI components.
* **Structured Prompt Engineering (`src/lib/prompts.ts`)**: Eight reusable prompt templates (`grammar`, `translate`, `lesson`, `practice`, `assess`, `explain`, `pronounce`, `ask`) parameterized by target language (`es`, `fr`, `ja`) and student proficiency level (`beginner`, `intermediate`, `advanced`).
* **Real-Time Streaming & Cancellation (`/api/ai/stream`)**: Streams generated text incrementally to the browser with live typing indicators and an `AbortController` that cancels both the UI stream and the upstream LLM request when stopped.
* **End-to-End Educational Safety**: Integrates the teacher-managed blocked word filter across both student prompts and AI responses—including chunk-by-chunk inspection during live streaming.

## Key Engineering Insights

### 1. Decoupling the LLM Provider Protects Architecture
By routing all AI requests through a single service module (`llm.ts`), the rest of the application remains completely unaware of whether responses come from Gemini, OpenAI, or a local model. During development, switching from a slower model (`gemini-4-hydrogen`, which took ~52s) to a faster model required changing a single environment variable (`GEMINI_MODEL`) without touching application code.

### 2. Prompt Templates Need Structure and Guardrails
Open-ended prompts often produce overly long or inconsistent answers for language learners. Structuring templates with an explicit system persona ("friendly language tutor for school students"), clear task constraints (e.g., "5 vocabulary words and 2 example sentences"), and explicit learner levels produced predictable, age-appropriate educational content.

### 3. Streaming Improves Perceived Latency, But Complicates Moderation
Waiting 10–50 seconds for a full batch response hurts the classroom experience. Streaming solves this by displaying the first words almost immediately. However, because text is sent before the full response exists, safety filtering cannot wait until the end. Inspecting the accumulated buffer (`sent + chunk`) on every incoming chunk allows the server to cut the stream immediately if a blocked word begins to form.

### 4. Handling AI Unreliability Gracefully
External LLM APIs can fail intermittently (such as transient 502 errors or rate limits) or generate inaccurate explanations. Combining server-side error catching with student-friendly fallback messages, empty-response checks, and a clear UI disclaimer ("AI can make mistakes; do not enter personal information") sets realistic expectations and protects user trust.

## Current Limitations & Next Steps

* **Modality & Search Scope**: Pronunciation guides are currently text-based rather than audio-analyzed, and semantic search is approximated via a free-question task rather than vector embeddings.
* **Production Observability & Failover**: Adding token/cost tracking per classroom, structured latency metrics, and automatic fallback to a secondary LLM provider would make the system resilient at scale.
* **Semantic Moderation**: Combining exact blocked-word filtering with an AI-based safety classifier would catch inappropriate phrasing that avoids specific banned keywords.