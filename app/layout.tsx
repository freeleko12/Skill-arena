import "./globals.css";
import Link from "next/link";
import type { Metadata } from "next";
import Nav from "@/components/Nav";
export const metadata: Metadata = { title: "Skill Arena", description: "Compete with skill. Win with merit." };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en-ZA"><body>
    <header className="border-b border-electric/30 p-4"><Link href="/" className="font-black italic">SKILL <span className="text-sky">ARENA</span></Link></header>
    <main className="mx-auto max-w-5xl px-4 pt-6 pb-28">{children}</main>
    <Nav /></body></html>;
}
