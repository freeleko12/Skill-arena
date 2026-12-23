"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
export default function Nav() {
  const [signedIn, setSignedIn] = useState(false);
  useEffect(() => {
    const sub = supabase?.auth.onAuthStateChange((_event, session) => setSignedIn(!!session));
    return () => sub?.data.subscription.unsubscribe();
  }, []);
  const links = [["/", "Home"], ["/games", "Games"], ...(signedIn ? [["/dashboard", "Dashboard"]] : [["/login", "Log in"], ["/register", "Join"]])];
  return <nav aria-label="Main" className="fixed inset-x-0 bottom-0 flex bg-panel border-t border-electric/40 pb-[env(safe-area-inset-bottom)]">
    {links.map(([href, label]) => <Link key={href} href={href} className="flex-1 py-4 text-center text-sm font-bold">{label}</Link>)}
  </nav>;
}
