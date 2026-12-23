// Resets one learner's assignments for a tool so they start fresh: deletes the Assignment rows
// (their AssignmentEvent progress goes with them via onDelete: Cascade). Needs the PRODUCTION
// DATABASE_URL and CLERK_SECRET_KEY in the environment.
//
// Dry run (lists matches, deletes nothing):  npx tsx scripts/reset-assignments.ts sneha playwright
// Apply:                                     npx tsx scripts/reset-assignments.ts sneha playwright --apply
// The first argument is a Clerk search (name, username or email); it must match exactly one user.

import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const [query, tool] = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const APPLY = process.argv.includes("--apply");
if (!query || !tool) throw new Error("usage: reset-assignments.ts <name|email> <tool> [--apply]");

type ClerkUser = { id: string; first_name: string | null; last_name: string | null; username: string | null; email_addresses: { email_address: string }[] };

async function main() {
  const res = await fetch(`https://api.clerk.com/v1/users?query=${encodeURIComponent(query)}&limit=20`, {
    headers: { Authorization: `Bearer ${process.env.CLERK_SECRET_KEY}` },
  });
  if (!res.ok) throw new Error(`Clerk ${res.status}: ${await res.text()}`);
  const users = (await res.json()) as ClerkUser[];
  for (const u of users) console.log(u.id, u.first_name ?? "", u.last_name ?? "", u.username ?? "", u.email_addresses.map((e) => e.email_address).join(","));
  if (users.length !== 1) throw new Error(`"${query}" matched ${users.length} users; use a more specific name or the email`);

  const prisma = new PrismaClient();
  const where = { userId: users[0].id, tool };
  const rows = await prisma.assignment.findMany({ where, include: { _count: { select: { events: true } } } });
  for (const a of rows) console.log(`  ${a.slug.padEnd(22)} ${a.completedAt ? "completed" : "open     "} ${a._count.events} events`);
  if (!APPLY) console.log(`\nDry run: ${rows.length} ${tool} assignments would be deleted. Re-run with --apply.`);
  else console.log(`\nDeleted ${(await prisma.assignment.deleteMany({ where })).count} ${tool} assignments.`);
  await prisma.$disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
