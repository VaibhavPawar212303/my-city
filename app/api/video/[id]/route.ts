import { NextResponse } from "next/server";
import { isOwner } from "@/lib/owner";
import { OPENROUTER_API, isJobId, openrouterHeaders } from "@/lib/openrouter-video";

// Job status, polled by the studio page. Owner only.
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isOwner())) return new NextResponse("Not found", { status: 404 });
  const { id } = await params;
  if (!isJobId(id)) return NextResponse.json({ error: "Bad job id" }, { status: 400 });

  try {
    const res = await fetch(`${OPENROUTER_API}/videos/${id}`, { headers: openrouterHeaders(), cache: "no-store" });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) return NextResponse.json({ error: data?.error?.message ?? `OpenRouter ${res.status}` }, { status: 502 });
    // Don't pass signed download URLs to the browser; the content route proxies the file.
    return NextResponse.json({ id, status: data.status, error: data.error ?? null });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Status check failed" }, { status: 500 });
  }
}
