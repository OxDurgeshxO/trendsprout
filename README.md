# 🌱 TrendSprout AI — TikTok Creator Studio

[![Live Demo](https://img.shields.io/badge/Live%20Demo-trendsprout.durgeshdsinha.workers.dev-10b981?style=for-the-badge&logo=cloudflare)](https://trendsprout.durgeshdsinha.workers.dev)
[![React 19](https://img.shields.io/badge/React%2019-v19.2-61dafb?style=for-the-badge&logo=react)](https://react.dev)
[![TanStack Start](https://img.shields.io/badge/TanStack%20Start-SSR%20Engine-ff4154?style=for-the-badge)](https://tanstack.com/start)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind%20CSS-v4-38bdf8?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-v5.9-3178c6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org)

**TrendSprout AI** is an AI-powered content strategy studio engineered for TikTok creators, brands, and digital storytellers. It eliminates creator burnout by generating coordinated, high-retention content bundles consisting of:

1. **Video Concepts & 3-Act Pacing Arcs** with explicit hook strategies, text overlays, and audio cues.
2. **High-Retention Captions** with targeted hook styles and psychological engagement tactics (save, comment, share triggers).
3. **Tiered Hashtag Matrices** scientifically clustered into broad discovery, targeted mid-tier, and niche community tags.

Live Production Deployment: **[https://trendsprout.durgeshdsinha.workers.dev](https://trendsprout.durgeshdsinha.workers.dev)**

---

## ✨ Key Capabilities & Algorithmic Strategy

- **Coordinated 3-Part Content Sets**: Unlike generic AI copywriters that produce detached captions, TrendSprout aligns the video hook, pacing breakdown, caption, and hashtag clusters into a unified narrative.
- **3-Act Video Breakdown & Hook Strategies**: Formats content into proven TikTok archetypes (Transformations, Exposes, Comparisons, Tutorials, and Listicles) with strict 0-3s hook requirements.
- **Predictive Engagement Scoring**: Evaluates each concept across 4 key TikTok algorithm levers:
  - 👁️ _Watch Time Retention_
  - 🔄 _Shareability_
  - 💬 _Comment Bait_
  - 📌 _Save Likelihood_
- **3-Tier Hashtag Clustering**: Avoids spammy tags (`#fyp`) in favor of balanced clusters (1–2 high-volume discovery tags + 1–2 mid-tier targeted tags + 1–2 high-conversion niche tags).
- **Local Persistence & Export**: Saves generation history in `localStorage` across browser refreshes and provides one-click script export to formatted Markdown (`.md`) files.
- **Zero-Config Showcase Engine + Live AI**: Runs instantly out-of-the-box with rich presets (Fashion, Fitness, Gaming, Travel, Food, Tech) and dynamic niche synthesis, with automatic live model generation whenever `GEMINI_API_KEY` or `OPENAI_API_KEY` is provided.

---

## 🛠️ Architecture & Tech Stack

`mermaid
flowchart TD
    subgraph InputTier['Creator Input']
        Topic['Topic / Hook Prompt']
        Style['Pacing & Emotion Profile']
    end

    subgraph Engine['TrendSprout AI Engine (TanStack Start Server Fn)']
        Router['SSR & API Protection']
        LLM['Google Gemini / OpenAI Pipeline']
    end

    subgraph OutputBundle['Generated Production Bundle']
        Arc['3-Act Pacing Arc & Video Concepts']
        Cap['Retention-Optimized Captions']
        Tags['Tiered Hashtag Clusters']
    end

    InputTier --> Engine
    Engine --> OutputBundle

    style InputTier fill:#1e293b,stroke:#3b82f6,stroke-width:2px,color:#fff
    style Engine fill:#1e293b,stroke:#06b6d4,stroke-width:2px,color:#fff
    style OutputBundle fill:#1e293b,stroke:#10b981,stroke-width:2px,color:#fff
`


| Layer                  | Technology                             | Details                                                     |
| :--------------------- | :------------------------------------- | :---------------------------------------------------------- |
| **Frontend Framework** | **React 19** (`^19.2.4`)               | Modern React hooks, transitions, and concurrent rendering   |
| **Full-Stack / SSR**   | **TanStack Start** (`~1.168.61`)       | SSR Server Functions (`createServerFn`) protecting API keys |
| **Client Routing**     | **TanStack Router** (`^1.171.0`)       | Type-safe, file-based routing and navigation                |
| **Styling & Design**   | **Tailwind CSS v4** (`^4.1.18`)        | Native CSS variables, glassmorphism, responsive grids       |
| **Build Tooling**      | **Vite 7** (`^7.3.8`) & **TypeScript** | Lightning-fast HMR and strict type validation               |
| **Deployment**         | **Cloudflare Workers**                 | `@cloudflare/vite-plugin` SSR & static asset streaming      |

```
trendsprout/
├── src/
│   ├── lib/
│   │   ├── auth.ts          # Session management & instant demo workspace helpers
│   │   ├── database.ts      # Planned Supabase relational schema & typing
│   │   ├── generate.ts      # Unified server function & multi-provider generation engine
│   │   └── prompts.ts       # Algorithmic TikTok hook & hashtag prompt engineering
│   ├── routes/
│   │   ├── __root.tsx       # Root document shell, SEO metadata & favicon links
│   │   ├── index.tsx        # High-conversion SaaS landing page (hero, features, pricing)
│   │   ├── dashboard.tsx    # AI Studio workspace with copy tools, persistence & export
│   │   ├── login.tsx        # Authentication page with 1-click demo workspace
│   │   └── signup.tsx       # Creator onboarding flow
│   ├── styles/
│   │   └── app.css          # Tailwind CSS v4 entrypoint
│   ├── routeTree.gen.ts     # Auto-generated type-safe router tree
│   └── router.tsx           # Router instantiation
├── public/                  # Favicons, webmanifest, and static assets
├── vite.config.ts           # Vite, React, Tailwind v4, & TanStack Start config
└── package.json             # Scripts & dependencies
```

---

## 🚀 Quickstart & Local Development

### Prerequisites

- Node.js (v18+) or Bun

### 1. Clone the repository

```bash
git clone https://github.com/OxDurgeshxO/trendsprout.git
cd trendsprout
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### 4. Optional: Enable Live AI Generation (Server-Side)

Create a `.env` file in the project root (or set server-side runtime secrets in your deployment host — never prefix LLM keys with `VITE_`):

```env
# Google Gemini API Key (server-side only)
GEMINI_API_KEY=your_gemini_api_key
# Optional: Gemini model (default: gemini-flash-latest, Google's alias for the current Flash model)
GEMINI_MODEL=gemini-flash-latest

# Or OpenAI API Key (server-side only)
OPENAI_API_KEY=your_openai_api_key
```

_(If no API key is set, TrendSprout seamlessly utilizes its deterministic Showcase Engine with complete preset coverage)._

On the live Cloudflare Worker, the key is a Worker secret. Run this from your home folder, not System32:

```bash
npx wrangler secret put GEMINI_API_KEY --name trendsprout
```

With a key set, the dashboard shows **Engine: ✨ Live Model**. Without one, it shows **Showcase Engine**.

Live requests are limited to 10 a minute and 10 a day per visitor, and 100 a day for the whole site (`src/lib/daily-limit.ts`). Past a daily limit, or if the AI takes longer than 10 seconds, visitors get labelled example content. To switch live AI off without a deploy, delete the `GEMINI_API_KEY` secret from the Worker.

### 5. Typecheck and Production Build

```bash
npm run typecheck
npm run build
```

---

## 📄 License

MIT License. Created by [Durgesh](https://github.com/OxDurgeshxO).


## 🎬 Content Engine Architecture

```mermaid
flowchart TD
    User["Creator Input (Niche / Prompt / Trend Goal)"] --> LLM["LLM Script & Concept Synthesis"]
    LLM --> Story["3-Act Visual Storyboard Decomposition"]
    LLM --> Audio["Audio Hook & Voiceover Pacing Engine"]
    LLM --> Copy["Hashtag Optimization & SEO Captions"]
    Story --> Studio["Full-Stack Content Studio (TanStack Start + Tailwind v4)"]
    Audio --> Studio
    Copy --> Studio
    Studio --> Export["One-Click Export & Multi-Platform Publisher"]
```
