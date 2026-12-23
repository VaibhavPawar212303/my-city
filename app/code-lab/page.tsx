import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { LandingNavbar } from "@/app/_components/landing-navbar";
import { DsaFooter } from "@/app/(marketing)/dsa/_components/dsa-footer";
import "./code-lab.css";

// Outside the (marketing) group on purpose: its layout needs Clerk, and this page must work without keys.
export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Code Lab: learn C and Java by playing",
  description: "Learn C and Java from zero. Write real code, hunt bugs and predict outputs with Bolt the robot. If your code is wrong, nothing runs.",
  alternates: { canonical: "/code-lab" },
  openGraph: { title: "Code Lab: learn C and Java by playing", description: "Write code, fix bugs and watch an isometric diagram run it step by step." },
};

// Our own static markup, read at build time.
const html = readFileSync(join(process.cwd(), "app/code-lab/content.html"), "utf8");

export default function CodeLabPage() {
  return (
    <>
      <LandingNavbar />
      <div className="code-lab pt-20" dangerouslySetInnerHTML={{ __html: html }} />
      <DsaFooter active="code-lab" />
    </>
  );
}
