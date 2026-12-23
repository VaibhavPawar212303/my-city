// Wan 3.0 video generation through OpenRouter's video API. Server-only: uses OPENROUTER_API_KEY.
export const OPENROUTER_API = "https://openrouter.ai/api/v1";
export const VIDEO_MODEL = "alibaba/wan-3.0";

export const DURATIONS = [5, 10] as const;
export const RESOLUTIONS = ["480p", "720p", "1080p"] as const;
export const ASPECT_RATIOS = ["16:9", "9:16", "1:1"] as const;
export const DONE_STATUSES = ["completed", "failed", "cancelled", "expired"];

export function openrouterHeaders(): Record<string, string> {
  const key = process.env.OPENROUTER_API_KEY;
  if (!key) throw new Error("OPENROUTER_API_KEY is not set");
  return { Authorization: `Bearer ${key}`, "Content-Type": "application/json" };
}

// OpenRouter job ids are opaque tokens; keep them to a safe charset before putting them in a URL path.
export const isJobId = (v: string) => /^[\w-]{1,128}$/.test(v);
