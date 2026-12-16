# StudyBEE

An AI-powered collaborative study platform built with React, Express, PostgreSQL, Clerk, Google Gemini, and WebSockets.

## Features

- **Study Materials & AI Tools:** Upload PDFs, notes, or audio/video lectures to generate summaries, flashcards, quizzes, and interactive mind maps (`reactflow`).
- **AI Tutor Chat:** Streaming AI chat (`Server-Sent Events`) powered by Google Gemini, with context from your uploaded materials.
- **Audio Library:** Lecture transcription powered by Deepgram.
- **Real-Time Collaboration:** Live study rooms with a synchronized whiteboard (`WebSockets`), room chat, concentration mode, and break timers.
- **Productivity & Gamification:** Pomodoro timer, to-do list, study analytics (`recharts`), XP system, and leaderboard.

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, Shadcn/Radix UI, Framer Motion, Wouter, TanStack React Query
- **Backend:** Node.js, Express, `ws` (WebSockets), Drizzle ORM
- **Database:** PostgreSQL (Neon Serverless)
- **Auth:** Clerk (`@clerk/clerk-react`, `@clerk/clerk-sdk-node`)
- **AI & Media:** Google Gemini (`@google/genai`), Deepgram (`@deepgram/sdk`), UploadThing

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` and fill in your keys (`DATABASE_URL`, `CLERK_SECRET_KEY`, `VITE_CLERK_PUBLISHABLE_KEY`, `GEMINI_API_KEY`, `DEEPGRAM_API_KEY`, `UPLOADTHING_TOKEN`).

3. **Push database schema:**
   ```bash
   npm run db:push
   ```

4. **Run in development:**
   ```bash
   npm run dev
   ```
   The app runs at `http://127.0.0.1:5000`.
