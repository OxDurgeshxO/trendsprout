// Server-only: pages call this through ./generate-content and import only types.
import { getRequestHeader, setResponseStatus } from "@tanstack/react-start/server";
import { isContentSet } from "./content-set";
import { exampleSets } from "./examples";

// ─── Type definitions (matching prompt strategy schemas) ───

export interface Caption {
  caption: string;
  hook_style: string;
  engagement_tactic: string;
  tone: string;
}

export interface VideoHook {
  description: string;
  text_overlay: string;
  first_3_words_audio: string;
}

export interface VideoAct {
  time: string;
  content: string;
}

export interface FormatTips {
  ideal_length: string;
  pacing: string;
  lighting: string;
}

export interface EngagementScores {
  watch_time_retention: number;
  shareability: number;
  comment_bait: number;
  save_likelihood: number;
}

export interface VideoConcept {
  title: string;
  structure_type: string;
  hook: VideoHook;
  acts: VideoAct[];
  audio_suggestion: string;
  text_strategy: string;
  engagement_trigger: string;
  format_tips: FormatTips;
  predicted_engagement_scores: EngagementScores;
}

export interface TierBreakdown {
  high_volume: string[];
  mid_tier: string[];
  niche: string[];
}

export interface HashtagSet {
  set_id: number;
  hashtags: string[];
  tier_breakdown: TierBreakdown;
  rationale: string;
  reach_quality: string;
}

export interface ContentSet {
  content_set_id: number;
  video_concept: VideoConcept;
  caption: Caption;
  hashtags: HashtagSet;
  coherence_note: string;
}

// ─── Request / response types ───

export interface GenerateRequest {
  niche: string;
  audience?: string;
  tone?: string;
  count?: number;
}

export interface GenerateResponse {
  success: boolean;
  data: ContentSet[];
  provider?: string;
  error?: string;
}

// ─── Live LLM Generator with Multi-Provider Support ───

export interface ServerLlmKeys {
  geminiKey?: string;
  openaiKey?: string;
}

/**
 * Resolve LLM credentials strictly from server-side environment variables.
 * Never reads client-exposed VITE_* environment variables.
 */
export function resolveServerLlmKeys(): ServerLlmKeys {
  if (typeof process === "undefined") {
    return {};
  }
  const geminiKey = process.env?.GEMINI_API_KEY?.trim() || undefined;
  const openaiKey = process.env?.OPENAI_API_KEY?.trim() || undefined;
  return { geminiKey, openaiKey };
}

const AI_TIMEOUT_MS = 10_000;

/** Reads the sets out of a model answer, dropping any the dashboard cannot show. */
function parseSets(text: string): ContentSet[] {
  const match = /\[[\s\S]*\]/.exec(text);
  const parsed: unknown = match ? JSON.parse(match[0]) : [];
  return (Array.isArray(parsed) ? parsed : [])
    .filter(isContentSet)
    .map((set, i) => ({ ...set, content_set_id: i + 1 }));
}

async function tryLiveLLM(data: GenerateRequest): Promise<ContentSet[] | null> {
  const { geminiKey, openaiKey } = resolveServerLlmKeys();

  const prompt = `You are TrendSprout, an expert TikTok content strategist.
Generate ${String(data.count ?? 2)} content set(s) for a creator in the "${data.niche}" niche.
${data.audience ? `Target audience: ${data.audience}.` : ""}
Tone: ${data.tone ?? "educational"}.

Respond ONLY with a valid JSON array of ContentSet objects with this exact structure:
[{
  "content_set_id": 1,
  "video_concept": {
    "title": "...",
    "structure_type": "A_transformation|B_expose|C_story|D_comparison|E_challenge|F_tutorial|I_list",
    "hook": { "description": "...", "text_overlay": "...", "first_3_words_audio": "..." },
    "acts": [{ "time": "0:00-0:05", "content": "..." }],
    "audio_suggestion": "...",
    "text_strategy": "...",
    "engagement_trigger": "...",
    "format_tips": { "ideal_length": "...", "pacing": "...", "lighting": "..." },
    "predicted_engagement_scores": { "watch_time_retention": 8, "shareability": 7, "comment_bait": 8, "save_likelihood": 9 }
  },
  "caption": { "caption": "...", "hook_style": "...", "engagement_tactic": "...", "tone": "..." },
  "hashtags": {
    "set_id": 1,
    "hashtags": ["#Tag1", "#Tag2"],
    "tier_breakdown": { "high_volume": ["#Tag1"], "mid_tier": ["#Tag2"], "niche": ["#Tag3"] },
    "rationale": "...",
    "reach_quality": "targeted|broad"
  },
  "coherence_note": "..."
}]`;

  // 1. Try Gemini
  if (geminiKey) {
    // gemini-2.5-* returns 404 for keys that never used it, so default to Google's
    // maintained alias for the current Flash model. GEMINI_MODEL overrides it.
    const model =
      (typeof process !== "undefined" && process.env?.GEMINI_MODEL?.trim()) ||
      "gemini-flash-latest";
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
        {
          method: "POST",
          signal: AbortSignal.timeout(AI_TIMEOUT_MS),
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": geminiKey,
          },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            // JSON mode, with room for thinking tokens plus the JSON answer.
            generationConfig: {
              temperature: 0.7,
              maxOutputTokens: 16384,
              responseMimeType: "application/json",
            },
          }),
        },
      );
      if (res.ok) {
        const json = (await res.json()) as {
          candidates?: Array<{
            content?: { parts?: Array<{ text?: string }> };
          }>;
        };
        const rawText = json.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
        const sets = parseSets(rawText);
        if (sets.length > 0) return sets;
        console.warn("[generate] Gemini returned no usable sets; using fallback");
      } else {
        // Status only: never log the key or the response body.
        console.warn(
          `[generate] Gemini request failed with HTTP ${String(res.status)}; using fallback`,
        );
      }
    } catch (err) {
      console.warn(
        "[generate] Gemini call threw; using fallback:",
        err instanceof Error ? err.name : "unknown",
      );
    }
  }

  // 2. Try OpenAI
  if (openaiKey) {
    try {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        signal: AbortSignal.timeout(AI_TIMEOUT_MS),
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openaiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            {
              role: "system",
              content:
                "You are an expert TikTok content strategist. Output strictly valid JSON.",
            },
            { role: "user", content: prompt },
          ],
          temperature: 0.8,
        }),
      });
      if (res.ok) {
        const json = (await res.json()) as {
          choices?: Array<{ message?: { content?: string } }>;
        };
        const raw = json.choices?.[0]?.message?.content ?? "";
        const sets = parseSets(raw);
        if (sets.length > 0) return sets;
      }
    } catch {
      // Fall through
    }
  }

  return null;
}

// ─── Limits on live AI requests ───

interface LimitBindings {
  GENERATE_LIMIT?: {
    limit(options: { key: string }): Promise<{ success: boolean }>;
  };
  DAILY_LIMIT?: {
    idFromName(name: string): unknown;
    get(id: unknown): { take(visitor: string): Promise<boolean> };
  };
}

/** One IPv6 customer owns a whole /64 network, so count that as one visitor. */
export function visitorKey(ip: string): string {
  if (!ip.includes(":")) return ip;
  const [head, tail] = ip.split("::").map((p) => (p ? p.split(":") : []));
  const groups = tail
    ? [...head, ...Array(8 - head.length - tail.length).fill("0"), ...tail]
    : head;
  return groups
    .slice(0, 4)
    .map((g) => parseInt(g, 16).toString(16))
    .join(":");
}

/** Throws at the per-minute limit. False means: use the examples instead. */
async function mayCallAi(): Promise<boolean> {
  const { env } = (await import("cloudflare:workers")) as unknown as {
    env: LimitBindings;
  };
  const { geminiKey, openaiKey } = resolveServerLlmKeys();
  // Without both limits in place, never spend the AI quota.
  if (!env.GENERATE_LIMIT || !env.DAILY_LIMIT) return false;

  const visitor = visitorKey(getRequestHeader("cf-connecting-ip") ?? "local");
  if (!(await env.GENERATE_LIMIT.limit({ key: visitor })).success) {
    setResponseStatus(429);
    throw new Error("Too many requests. Please wait a minute and try again.");
  }
  if (!geminiKey && !openaiKey) return false;

  try {
    const today = new Date().toISOString().slice(0, 10);
    const counter = env.DAILY_LIMIT.get(env.DAILY_LIMIT.idFromName(today));
    return await counter.take(visitor);
  } catch {
    console.warn("[generate] Daily limit unavailable; using fallback");
    return false;
  }
}

// ─── Request handling, called by the server function ───

export function validateRequest(input: unknown) {
  const raw = (
    input && typeof input === "object" && "data" in input ? input.data : input
  ) as Record<string, unknown> | null | undefined;
  const text = (value: unknown) =>
    typeof value === "string" ? value.trim() : "";

  const niche = text(raw?.niche);
  const audience = text(raw?.audience);
  const tone = text(raw?.tone) || "educational";
  if (!niche) {
    throw new Error("'niche' is required and must be a non-empty string");
  }
  if (niche.length > 100 || audience.length > 200 || tone.length > 40) {
    throw new Error("Input is too long");
  }
  return { niche, audience, tone, count: raw?.count === 1 ? 1 : 2 };
}

export async function generateSets(
  data: ReturnType<typeof validateRequest>,
): Promise<GenerateResponse> {
  const live = (await mayCallAi()) ? await tryLiveLLM(data) : null;
  return {
    success: true,
    data: (live ?? exampleSets(data)).slice(0, data.count),
    provider: live ? "live" : "showcase-engine",
  };
}
