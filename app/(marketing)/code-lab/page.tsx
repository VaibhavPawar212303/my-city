import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { DsaFooter } from "@/app/(marketing)/dsa/_components/dsa-footer";
import "./code-lab.css";

export const metadata: Metadata = {
  title: "Code Lab: learn C and Java by playing",
  description: "Learn C and Java from zero. Write real code, hunt bugs and predict outputs with Bolt the robot. If your code is wrong, nothing runs.",
  alternates: { canonical: "/code-lab" },
  openGraph: { title: "Code Lab: learn C and Java by playing", description: "Write code, fix bugs and watch an isometric diagram run it step by step." },
};

// Our own static markup, read at build time.
const html = readFileSync(join(process.cwd(), "app/(marketing)/code-lab/content.html"), "utf8");

export default function CodeLabPage() {
  return (
    <>
      <div className="code-lab" dangerouslySetInnerHTML={{ __html: html }} />
      <DsaFooter active="code-lab" />
    </>
  );
}
