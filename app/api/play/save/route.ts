import { randomBytes } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { cityPeople } from "@/lib/city";
import { prisma } from "@/lib/db";
import { NO_TOOL } from "@/lib/tools";

export const dynamic = "force-dynamic";

// City of Code saves reuse Assignment / AssignmentEvent (no schema change), like DSA progress: one
// assignment per learner with slug "city", and one event whose signals hold the save. The event's
// createdAt is the save's revision. Leaderboards only query their own slugs.
const SLUG = "city";
const NAME = "save";
const MAX = 200_000;

const where = (userId: string) => ({ userId_slug_tool: { userId, slug: SLUG, tool: NO_TOOL } });
const stale = () => NextResponse.json({ error: "A newer city is saved." }, { status: 409 });

// Signed out, this only returns the publishable key the static game page needs to load Clerk.
export async function GET() {
  const key = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ key, user: null });

  const a = await prisma.assignment.findUnique({ where: where(userId), select: { events: { where: { name: NAME } } } });
  const e = a?.events[0];
  return NextResponse.json({ key, user: userId, save: e?.signals ?? null, rev: e?.createdAt.toISOString() ?? null });
}

const isText = (v: unknown): v is string | null => v === null || (typeof v === "string" && v.length <= MAX);
const isJson = (v: string | null) => {
  if (v === null) return true;
  try {
    return typeof JSON.parse(v) === "object";
  } catch {
    return false;
  }
};

export async function PUT(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Sign in to save your city." }, { status: 401 });

  const body = await req.json().catch(() => null);
  const { user, city, extras, rev } = body ?? {};
  // The page says whose city this is, so an account switch in another tab cannot cross-save.
  if (user !== userId) return stale();
  if (!isText(city) || !isText(extras) || !isJson(city) || !isJson(extras)) {
    return NextResponse.json({ error: "Bad save." }, { status: 400 });
  }
  if (rev !== null && (typeof rev !== "string" || Number.isNaN(Date.parse(rev)))) {
    return NextResponse.json({ error: "Bad save." }, { status: 400 });
  }

  const { id: assignmentId } = await prisma.assignment.upsert({
    where: where(userId),
    update: {},
    create: { userId, slug: SLUG, tool: NO_TOOL, token: randomBytes(9).toString("base64url") },
    select: { id: true },
  });

  const signals = { city, extras, people: cityPeople(city) };
  const now = new Date();
  if (rev === null) {
    const created = await prisma.assignmentEvent.create({ data: { assignmentId, name: NAME, signals, createdAt: now } }).catch(() => null);
    if (!created) return stale();
  } else {
    // Only replaces the revision the page last saw.
    const { count } = await prisma.assignmentEvent.updateMany({
      where: { assignmentId, name: NAME, createdAt: new Date(rev) },
      data: { signals, createdAt: now },
    });
    if (!count) return stale();
  }
  return NextResponse.json({ rev: now.toISOString() });
}
