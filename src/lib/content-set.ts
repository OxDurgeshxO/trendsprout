import type { ContentSet } from "./generate";

// Every field the dashboard reads. An array lists the shape of its items.
const SHAPE = {
  video_concept: {
    title: "",
    structure_type: "",
    hook: { description: "", text_overlay: "", first_3_words_audio: "" },
    acts: [{ time: "", content: "" }],
    audio_suggestion: "",
    format_tips: { ideal_length: "", pacing: "" },
    predicted_engagement_scores: {
      watch_time_retention: 0,
      shareability: 0,
      comment_bait: 0,
      save_likelihood: 0,
    },
  },
  caption: { caption: "", hook_style: "", engagement_tactic: "", tone: "" },
  hashtags: {
    hashtags: [""],
    tier_breakdown: { high_volume: [""], mid_tier: [""], niche: [""] },
    rationale: "",
    reach_quality: "",
  },
  coherence_note: "",
};

function fits(value: unknown, shape: unknown): boolean {
  if (Array.isArray(shape)) {
    return Array.isArray(value) && value.every((item) => fits(item, shape[0]));
  }
  if (typeof shape === "object" && shape !== null) {
    return (
      typeof value === "object" &&
      value !== null &&
      Object.entries(shape).every(([key, inner]) =>
        fits((value as Record<string, unknown>)[key], inner),
      )
    );
  }
  return typeof value === typeof shape;
}

/** True when the dashboard can show this value without crashing. */
export function isContentSet(value: unknown): value is ContentSet {
  return fits(value, SHAPE);
}
