import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/db";
import { formatName, resolveNames } from "@/lib/leaderboard";

export const dynamic = "force-dynamic";

const TOP = 20;

// City of Code ranking by people, read from the saved cities. Equal cities share a rank.
// Public: it returns "First L." names and counts, never user ids.
export async function GET() {
  const { userId } = await auth();

  const rows = await prisma.$queryRaw<{ userId: string; people: number; rank: bigint }[]>`
    WITH board AS (
      SELECT a."userId", (e.signals->>'people')::int AS people,
             RANK() OVER (ORDER BY (e.signals->>'people')::int DESC) AS rank,
             ROW_NUMBER() OVER (ORDER BY (e.signals->>'people')::int DESC, a."startedAt") AS line
      FROM "AssignmentEvent" e
      JOIN "Assignment" a ON a.id = e."assignmentId"
      WHERE a.slug = 'city' AND e.name = 'save' AND (e.signals->>'people')::int > 0
    )
    SELECT "userId", people, rank FROM board WHERE line <= ${TOP} OR "userId" = ${userId ?? ""} ORDER BY line`;

  const names = await resolveNames(rows.map((r) => r.userId), false);
  return NextResponse.json({
    rows: rows.map((r) => ({
      rank: Number(r.rank),
      name: names.get(r.userId) ?? formatName(null, null, r.userId),
      people: r.people,
      you: r.userId === userId,
    })),
  });
}
