import type { Metadata } from "next";
import { GameFrame } from "./_components/game-frame";

export const metadata: Metadata = {
  title: "Play: Code Lab",
  description: "A game for learning C and Java: build programs, hunt bugs and predict outputs with Bolt the robot. Wrong code means nothing runs.",
  alternates: { canonical: "/play" },
};

// The game is static files in public/play; this page puts it inside the site's header and sidebar.
export default async function PlayPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { city, ...rest } = await searchParams;
  const query = new URLSearchParams(Object.entries(rest).filter((e): e is [string, string] => typeof e[1] === "string")).toString();
  return <GameFrame src={city !== undefined ? "/play/preview3d.html" : `/play/index.html${query && `?${query}`}`} />;
}
