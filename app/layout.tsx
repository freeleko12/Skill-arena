import "./globals.css";
import Link from "next/link";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Skill Arena", description: "Compete with skill. Win with merit." };
const nav = [["/","Home"],["/games","Games"],["/login","Log in"],["/register","Join"]];
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en-ZA"><body>
    <header className="border-b border-electric/30 p-4"><Link href="/" className="font-black italic">SKILL <span className="text-sky">ARENA</span></Link></header>
    <main className="mx-auto max-w-5xl px-4 pt-6 pb-28">{children}</main>
    <nav aria-label="Main" className="fixed inset-x-0 bottom-0 flex bg-panel border-t border-electric/40 pb-[env(safe-area-inset-bottom)]">
      {nav.map(([href,label]) => <Link key={href} href={href} className="flex-1 py-4 text-center text-sm font-bold">{label}</Link>)}
    </nav></body></html>;
}
