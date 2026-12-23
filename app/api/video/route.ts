import { NextResponse } from "next/server";
import { isOwner } from "@/lib/owner";
import { ASPECT_RATIOS, DURATIONS, OPENROUTER_API, RESOLUTIONS, VIDEO_MODEL, openrouterHeaders } from "@/lib/openrouter-video";

// Submits a Wan 3.0 video job. Owner only: anyone else gets 404 so the endpoint's existence isn't revealed.
export async function POST(req: Request) {
  if (!(await isOwner())) return new NextResponse("Not found", { status: 404 });

  const body = await req.json().catch(() => ({}));
  const prompt = typeof body.prompt === "string" ? body.prompt.trim().slice(0, 2000) : "";
  if (!prompt) return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
  const duration = DURATIONS.includes(body.duration) ? body.duration : 5;
  const resolution = RESOLUTIONS.includes(body.resolution) ? body.resolution : "480p";
  const aspect_ratio = ASPECT_RATIOS.includes(body.aspect_ratio) ? body.aspect_ratio : "16:9";

  try {
    const res = await fetch(`${OPENROUTER_API}/videos`, {
      method: "POST",
      headers: openrouterHeaders(),
      body: JSON.stringify({ model: VIDEO_MODEL, prompt, duration, resolution, aspect_ratio }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) return NextResponse.json({ error: data?.error?.message ?? `OpenRouter ${res.status}` }, { status: 502 });
    return NextResponse.json({ id: data.id, status: data.status ?? "queued" });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Submit failed" }, { status: 500 });
  }
}
