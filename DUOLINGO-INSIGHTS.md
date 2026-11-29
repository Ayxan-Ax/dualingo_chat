# Duolingo Classroom Chat: Insights

## What I built
A classroom chat with a type-safe message model, a Zod-validated form, a validating API route, custom error classes and teacher-managed blocked words.

## What I learned

**1. TypeScript and Zod protect different moments.**
TypeScript catches mistakes while I write code. It cannot check a message a user types while the app is running. Zod checks that data at runtime, and `z.infer` gives me the TypeScript type from the same schema, so the rules and the types never drift apart.

**2. The server is the real guard.**
The form validates in the browser, but anyone can skip the form and call the API directly. So the API validates again. Blocked words are checked only on the server, so students never see the list.

**3. TypeScript patterns became clear through small examples.**
Generics (one component for every language), utility types (`Pick`, `Omit`), type guards (`isFlagged`) and conditional types (different views for teachers and students) were confusing at first. They made sense once I tested each one on a tiny example.

**4. Errors need different audiences.**
Custom error classes (`ValidationError`, `ContentViolationError`) let me show students a short, friendly message while teachers get the code and details. An Error Boundary keeps the page alive when a component crashes.

**5. Moderation rules should be data, not code.**
My first version had a fixed word list in the code. Now teachers manage it per language through a protected API, and the server checks the teacher key on every change. A student cannot change the list.

## Limitations
- The teacher key is a simple shared secret, not real login. A real app needs authentication and roles.
- Blocked words are stored in server memory and reset when the server restarts. A real app needs a database.
- Matching is a simple "contains" check, so it can block harmless words that contain a blocked word.
- Words are blocked only in the language of the message.

## What I would do next
Add real authentication, store the word list in a database, and add whole-word matching.