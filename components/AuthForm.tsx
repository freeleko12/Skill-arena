"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
export default function AuthForm({ register = false }: { register?: boolean }) {
  const router = useRouter();
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!supabase) return setMsg("Accounts are not connected yet.");
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email")), password = String(f.get("password"));
    setBusy(true); setMsg("");
    const { data, error } = register
      ? await supabase.auth.signUp({ email, password, options: { data: { username: f.get("username") }, emailRedirectTo: `${location.origin}/dashboard` } })
      : await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) return setMsg(error.message.startsWith("Database error") ? "That username may be taken. Try another." : error.message);
    if (data.session) router.push("/dashboard");
    else setMsg("Check your email to confirm your account.");
  }
  return <form className="card mx-auto max-w-md space-y-4" onSubmit={submit}>
    <h1>{register ? "Create account" : "Log in"}</h1>
    {register && <label className="block">Username<input name="username" className="field" required minLength={3} maxLength={20} pattern="[A-Za-z0-9_]+" autoComplete="username" /></label>}
    <label className="block">Email<input name="email" className="field" type="email" required autoComplete="email" /></label>
    <label className="block">Password<input name="password" className="field" type="password" required minLength={register ? 10 : 1} autoComplete={register ? "new-password" : "current-password"} /></label>
    {register && <label className="flex gap-3"><input type="checkbox" required className="size-6" />I am 18 or older.</label>}
    <button disabled={busy} className="btn btn-primary w-full">{busy ? "Please wait…" : register ? "Register" : "Log in"}</button>
    {!register && <Link href="/forgot" className="block text-sky">Forgot password?</Link>}
    <p role="status" className="text-gold">{msg}</p>
  </form>;
}
