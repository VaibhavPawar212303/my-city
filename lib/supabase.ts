import { createClient } from "@supabase/supabase-js";

// Placeholder keeps the build alive without keys; calls then fail until the real value is set.
export const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "http://missing.invalid",
  process.env.SUPABASE_SERVICE_ROLE_KEY || "missing",
  { auth: { persistSession: false } }
);

export const supabaseBrowser = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "http://missing.invalid",
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "missing"
);

export function getStoragePathFromPublicUrl(bucket: string, url: string): string | null {
  const marker = `/storage/v1/object/public/${bucket}/`;
  const idx = url.indexOf(marker);
  return idx === -1 ? null : url.slice(idx + marker.length);
}
