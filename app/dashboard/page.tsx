"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import GameGrid from "@/components/GameGrid";
export default function Dashboard() {
  const router = useRouter();
  const [name, setName] = useState<string | null>(null);
  useEffect(() => {
    if (!supabase) { router.replace("/login"); return; }
    const db = supabase;
    db.auth.getSession().then(async ({ data }) => {
      if (!data.session) return router.replace("/login");
      const { data: p } = await db.from("profiles").select("username").eq("id", data.session.user.id).single();
      setName(p?.username ?? "Player");
    });
  }, [router]);
  if (name === null) return <p>Loading…</p>;
  return <>
    <h1>Welcome, <span className="text-gold">{name}</span></h1>
    <h2>Your stats</h2><p className="card">No games played yet. Scores and achievements will appear here.</p>
    <h2>Practice games</h2><GameGrid limit={3} />
    <p className="my-4"><Link href="/games" className="text-sky">All games</Link></p>
    <button className="btn btn-ghost" onClick={async () => { await supabase?.auth.signOut(); router.push("/"); }}>Log out</button>
  </>;
}
