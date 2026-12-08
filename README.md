# Rajesh Kanagaraj — AI/ML Engineer Portfolio

A clean, minimal Next.js portfolio styled in **Obsidian Dual-Accent Dark Mode** with a live interactive 4-theme switcher (`Emerald × Cyan`, `Cobalt × Violet`, `Amber × Rose`, `Teal × Lime`), subtle cursor spotlight, tactile floating 3D-tilt cards, a magnetic bottom dock, Projects, an interactive 2D **Vector Geometry** visualizer, Experience, Skills, Contact, and a streaming **Ask AI** assistant powered by `@google/genai` (`gemini-4-hydrogen`) with local fallback.

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Configuration

- Put your Gemini API key in `.env.local` (`GEMINI_API_KEY=...`). Without a key, `/api/chat` falls back to a local grounded responder.
- Edit bio, roles, skills, and links in `src/data/profile.ts` and projects in `src/data/systems.ts`.
