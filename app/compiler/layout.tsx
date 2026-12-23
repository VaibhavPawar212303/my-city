import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./compiler.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

export const metadata: Metadata = {
  title: "Memory Architect | Visualizing Stack & Heap",
  description: "An interactive educational tool for understanding low-level memory management.",
};

export default function CompilerLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // The app theme reads the Geist variables; point them at the compiler's own fonts here.
  return (
    <div
      className={`${inter.variable} ${jetbrainsMono.variable} font-sans`}
      style={{ "--font-geist-sans": "var(--font-inter)", "--font-geist-mono": "var(--font-jetbrains)" } as React.CSSProperties}
    >
      {children}
    </div>
  );
}
