"use client";
import { useState } from "react";
export default function AuthForm({ register = false }: { register?: boolean }) {
  const [msg, setMsg] = useState("");
  return <form className="card mx-auto max-w-md space-y-4" onSubmit={e => { e.preventDefault(); setMsg("Accounts are not open yet. Nothing was sent or saved."); }}>
    <h1>{register ? "Create account" : "Log in"}</h1>
    {register && <label className="block">Username<input className="field" required minLength={3} maxLength={20} pattern="[A-Za-z0-9_]+" autoComplete="username" /></label>}
    <label className="block">Email<input className="field" type="email" required autoComplete="email" /></label>
    <label className="block">Password<input className="field" type="password" required minLength={register ? 10 : 1} autoComplete={register ? "new-password" : "current-password"} /></label>
    {register && <label className="flex gap-3"><input type="checkbox" required className="size-6" />I am 18 or older.</label>}
    <button className="btn btn-primary w-full">{register ? "Register" : "Log in"}</button>
    <p role="status" className="text-gold">{msg}</p>
  </form>;
}
