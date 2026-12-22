# TrendSprout

A small web app that turns a niche ("indoor plants", "chess for beginners") into TikTok post ideas. Each set has a video concept with a timed scene breakdown, a matching caption, and hashtags in three tiers.

It is a free portfolio demo with no accounts and no payments.

**Live demo:** https://trendsprout.durgeshdsinha.workers.dev

## What it does

- Generates two content sets per request with Google Gemini, or OpenAI if you set that key instead.
- Shows clearly labelled example content when live AI is unavailable or a daily limit is reached.
- Copies captions and hashtags in one click, and exports sets as Markdown.
- Keeps your latest results in your browser. Your niche, audience and tone are sent to the AI provider.

The engagement scores in each set are the model's guesses, or fixed numbers in the examples. They are not based on TikTok data.

## How it works

```mermaid
flowchart LR
    Browser["Dashboard"] --> Fn["Server function"]
    Fn --> Limits["Limits: per minute and per day"]
    Limits -->|allowed| AI["Gemini or OpenAI"]
    AI --> Check["Check the answer's shape"]
    Check -->|valid| Browser
    Limits -->|daily limit reached| Examples["Example content"]
    AI -->|error or over 10 s| Examples
    Check -->|invalid| Examples
    Examples --> Browser
```

- **API keys stay on the server.** A test checks that no key is read from browser-visible variables.
- **Limits:** 10 requests a minute and 10 live AI requests a day per visitor, and 100 a day for the whole site. The daily count lives in a Cloudflare Durable Object, and visitor addresses are deleted 24 hours after a day's first request.

| Part | Built with |
| --- | --- |
| Pages and server functions | React 19, TanStack Start |
| Styles | Tailwind CSS 4 |
| Hosting | Cloudflare Workers |
| Tests | Vitest |

| File | Purpose |
| --- | --- |
| `src/routes/` | Pages |
| `src/lib/generate.ts` | Input checks, limits and AI calls |
| `src/lib/daily-limit.ts` | Daily counter |
| `src/lib/content-set.ts` | Shape check for AI answers and saved results |
| `src/lib/examples.ts` | Example content |
| `src/server.ts` | Worker entry point and security headers |

## Run it locally

You need Node.js 22.19 or newer.

```bash
git clone https://github.com/OxDurgeshxO/trendsprout.git
cd trendsprout
npm ci
npm run dev
```

Open http://localhost:3000. Without an API key you get the example content.

For live AI, create a `.env` file in the project folder. Never start these names with `VITE_`, because that would expose them to the browser.

```env
GEMINI_API_KEY=your_key
# Optional, defaults to gemini-flash-latest
GEMINI_MODEL=gemini-flash-latest
# Tried if Gemini is not set or fails
OPENAI_API_KEY=your_key
```

Check your changes:

```bash
npm run typecheck
npm test
npm run build
```

## Deploy

Cloudflare builds and deploys `main` automatically. The key is a Worker secret:

```bash
npx wrangler secret put GEMINI_API_KEY --name trendsprout
```

To switch live AI off without a deploy, delete that secret. Keep `SITE_TOTAL` in `src/lib/daily-limit.ts` below your key's daily request quota.

## License

[MIT](LICENSE)
