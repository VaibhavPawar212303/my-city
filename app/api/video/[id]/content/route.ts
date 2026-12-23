import { NextResponse } from "next/server";
import { isOwner } from "@/lib/owner";
import { OPENROUTER_API, isJobId, openrouterHeaders } from "@/lib/openrouter-video";

// Streams the finished MP4 from OpenRouter, so the API key never reaches the browser. Owner only.
export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isOwner())) return new NextResponse("Not found", { status: 404 });
  const { id } = await params;
  if (!isJobId(id)) return new NextResponse("Bad job id", { status: 400 });

  try {
    const res = await fetch(`${OPENROUTER_API}/videos/${id}/content?index=0`, { headers: openrouterHeaders() });
    if (!res.ok || !res.body) return new NextResponse(`OpenRouter ${res.status}`, { status: 502 });
    const download = new URL(req.url).searchParams.has("download");
    return new NextResponse(res.body, {
      headers: {
        "Content-Type": res.headers.get("content-type") ?? "video/mp4",
        "Cache-Control": "private, no-store",
        ...(download ? { "Content-Disposition": `attachment; filename="dappled-${id}.mp4"` } : {}),
      },
    });
  } catch (e) {
    return new NextResponse(e instanceof Error ? e.message : "Download failed", { status: 500 });
  }
}
