# Rajesh Kanagaraj — AI/ML Engineer Portfolio

A clean, minimal Next.js portfolio styled in **Obsidian Amber × Rose Dark Mode** (`#0F0B09` / `#1A1411` / `#FAF3EB` / `#F59E0B` / `#FB7185`) featuring subtle cursor spotlight, tactile forward-floating cards, a magnetic bottom dock, Projects, an interactive 2D **Vector Geometry** visualizer, Experience, Skills, Contact, and a streaming **Ask AI** assistant powered by `@google/genai` (`gemini-4-hydrogen`) with local fallback.

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Configuration

- Put your Gemini API key in `.env.local` (`GEMINI_API_KEY=...`). Without a key, `/api/chat` falls back to a local grounded responder.
- Edit bio, roles, skills, and links in `src/data/profile.ts` and projects in `src/data/systems.ts`.
