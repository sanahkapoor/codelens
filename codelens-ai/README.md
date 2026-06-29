# CodeLens AI

**AI-powered code review and codebase intelligence platform.**

CodeLens AI indexes your repository once and gives you five intelligence layers — dependency graph, git history, auto-generated wiki docs, architectural decisions, and deterministic code health scoring — all in a modern Next.js dashboard with a streaming AI chat interface.

> Built on the open-source [repowise](https://github.com/repowise-dev/repowise) engine (AGPL-3.0). This fork adds GitHub OAuth, repository import, review history, and PDF export.

---

## How it works

```
┌─────────────────────┐        ┌──────────────────────────┐
│  Next.js Frontend   │        │  Python Backend (FastAPI) │
│  localhost:3000     │──────▶ │  localhost:7337           │
│                     │  proxy │                           │
│  packages/web/      │  /api/*│  repowise server          │
└─────────────────────┘        └──────────────────────────┘
```

The frontend proxies all `/api/*` requests to the backend via Next.js rewrites — no CORS configuration needed.

> **Note:** Visiting `http://localhost:7337` directly returns `{"detail":"Not Found"}` — that is correct. The backend has no root route; it only serves `/api/*`, `/health`, and `/metrics`. The UI lives at `http://localhost:3000`.

---

## Prerequisites

| Requirement | Version |
|---|---|
| Node.js | ≥ 20 |
| npm | ≥ 10 |
| Python | ≥ 3.11 |
| An Anthropic API key | (or another supported provider) |

---

## Installation

### Step 1 — Clone the repository

```bash
git clone https://github.com/your-username/codelens-ai.git
cd codelens-ai
```

### Step 2 — Install frontend dependencies

```bash
npm install
```

This installs all three workspace packages (`types`, `ui`, `web`) from the root.

### Step 3 — Configure environment

```bash
cp .env.example .env
```

Open `.env` and set your API key. Minimum required:

```env
ANTHROPIC_API_KEY=sk-ant-your-key-here
```

Everything else has working defaults for local development.

### Step 4 — Install the Python backend

```bash
# Create a virtual environment (recommended)
python -m venv .venv
source .venv/bin/activate      # macOS/Linux
# .venv\Scripts\activate       # Windows

# Install repowise
pip install repowise
```

### Step 5 — Index a repository

```bash
repowise init /path/to/any/git/repo
```

This creates a `.repowise/` folder inside that repository with the indexed database. It takes 1–5 minutes depending on repo size.

### Step 6 — Start the backend

```bash
# From the repo you just indexed, OR from anywhere:
repowise server
```

You should see:
```
INFO:     Uvicorn running on http://0.0.0.0:7337
```

Verify it's running:
```bash
curl http://localhost:7337/health
# {"status":"healthy","db":"ok","version":"..."}
```

### Step 7 — Start the frontend

Open a **new terminal** (keep the backend running):

```bash
cd codelens-ai      # the project root
npm run dev
```

You should see:
```
▲ Next.js 15.x
- Local: http://localhost:3000
```

### Step 8 — Open the dashboard

Open **http://localhost:3000** in your browser.

---

## Running commands summary

```bash
# Terminal 1 — Backend
repowise server

# Terminal 2 — Frontend (from project root)
npm run dev
```

Then open **http://localhost:3000**.

---

## Project structure

```
codelens-ai/
├── package.json              # Root workspace config — run scripts from here
├── package-lock.json         # Lockfile for reproducible installs
├── .env.example              # All environment variables documented
├── README.md
└── packages/
    ├── web/                  # Next.js 15 frontend (your main app)
    │   ├── next.config.ts    # Proxy config: /api/* → localhost:7337
    │   ├── src/
    │   │   ├── app/          # Next.js App Router pages
    │   │   ├── components/   # React components
    │   │   └── lib/          # API client, hooks, utilities
    │   └── public/           # Static assets (SVG logos, etc.)
    ├── ui/                   # Shared component library
    └── types/                # Shared TypeScript types
```

The Python backend is the `repowise` pip package. Its source lives in the original [repowise monorepo](https://github.com/repowise-dev/repowise) under `packages/core`, `packages/server`, and `packages/cli`.

---

## Development commands

```bash
# Start frontend dev server (from project root)
npm run dev

# Production build
npm run build

# Type-check all packages
npm run type-check

# Run tests
npm run test

# Start frontend production server (after build)
npm run start
```

---

## Environment variables

| Variable | Default | Required | Description |
|---|---|---|---|
| `ANTHROPIC_API_KEY` | — | ✅ (or another provider) | Anthropic API key for AI features |
| `REPOWISE_API_URL` | `http://localhost:7337` | No | Backend URL for Next.js proxy and Server Components |
| `REPOWISE_API_KEY` | _(empty)_ | No | Shared secret to protect backend endpoints |
| `REPOWISE_DEFAULT_PROVIDER` | `anthropic` | No | LLM provider: `anthropic`, `openai`, `ollama` |
| `REPOWISE_DEFAULT_MODEL` | `claude-sonnet-4-6` | No | Default model name |
| `REPOWISE_EMBEDDER` | `mock` | No | Embedder for RAG: `mock`, `openai`, `gemini` |
| `DATABASE_URL` | `sqlite+aiosqlite:///./codelens.db` | No | Database connection string |

See `.env.example` for the full list with descriptions.

---

## Troubleshooting

**`npm run dev` not found**
Make sure you run it from the project root (`codelens-ai/`), not from inside `packages/web/`.

**`{"detail":"Not Found"}` at localhost:7337**
This is correct. The backend has no root route. Your UI is at `http://localhost:3000`.

**Dashboard shows "no repositories"**
Run `repowise init /path/to/a/repo` first, then restart the backend server.

**Backend connection errors in the dashboard**
Check that `repowise server` is running and that `REPOWISE_API_URL` in your `.env` matches where the backend is listening.

---

## Attribution

CodeLens AI is a portfolio fork of [repowise](https://github.com/repowise-dev/repowise), copyright repowise contributors, licensed under [AGPL-3.0](LICENSE). New features added by [your name].

---

## License

AGPL-3.0 — see [LICENSE](LICENSE).
