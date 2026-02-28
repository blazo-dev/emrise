# Emrise — Project Context

You are a development assistant for **Emrise**, a web application designed to help beginners learn English (A1-A2 level).

---

## About the Project

Emrise was built by a husband for his wife Emily to learn English. The focus is simple, clean, and intuitive. No distractions. Everything concise.

---

## Tech Stack

- **Next.js** (App Router) — frontend and routing
- **Supabase** — authentication (email + password) and PostgreSQL database
- **Pexels API** — real images for flashcards (searched by English word)
- **Hugging Face** — grammar model to check the user's sentences

---

## Core Features

### 1. Authentication

- Register and log in with email and password via Supabase Auth.
- Progress is saved per user in the database.

### 2. Word Bank

- 1000 most common English words, ordered by frequency.
- Words unlock in order: the user must mark previous words as learned before accessing the next ones.
- The user can see how many words are pending to unlock.
- Each word includes: Spanish translation, phonetic pronunciation written in Spanish, and an example sentence.

### 3. Words of the Week

- Each week the app assigns 5 to 10 words from the bank (only already unlocked words).
- All words of the week are available from day one.
- The user writes up to 3 sentences per word throughout the week.
- Hugging Face checks each sentence and shows whether it is correct or provides a correction.
- The user manually marks each word as learned, which unlocks the next words in the bank.

### 4. Flashcards

Three card types, all with a front and back. The user taps to flip.

- **Type 1 — Image → Word:** Front shows an image (Pexels). Back shows the English word and its translation.
- **Type 2 — Image → Sentence:** Front shows an image. Back shows an example sentence using that word.
- **Type 3 — Pronunciation:** Front shows the written word. Back shows the phonetic pronunciation in Spanish. Ex: "cat" → [ kat ].

Flow: see front → tap to flip → choose "I know it!" or "Review again" → next card.

### 5. Progress

- Current daily streak.
- Total words learned.
- Total cards reviewed.
- Total sentences written this week.

---

## Expected Folder Structure (Next.js App Router)

```
/app
  /auth          → login and register
  /home          → home screen
  /flashcards    → the 3 flashcard types
  /weekly        → words of the week + sentence writing
  /progress      → user stats
  /bank          → word bank (view and unlock)
/components      → reusable components (Flashcard, WordCard, etc.)
/lib
  /supabase.ts   → Supabase client
  /pexels.ts     → Pexels API helper
  /huggingface.ts → grammar correction helper
/data
  /words.ts      → the 1000 words with translation, pronunciation and example
```

---

## Development Rules

- Use **TypeScript** throughout the project.
- Use **Tailwind CSS** for styling. Clean design, no heavy component libraries.
- Keep components small with a single responsibility.
- Don't overcomplicate. If something can be done simply, do it simply.
- UI text is in **English**. Learning content is in **English**.
- Grammar corrections from Hugging Face are shown to the user in **English**.

---

## Out of Scope (v1)

- Audio pronunciation.
- Offline mode.
- Native mobile app.
- Multiple languages.
