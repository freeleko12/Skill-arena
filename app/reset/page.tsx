"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
export default function Reset() {
  const [msg, setMsg] = useState("");
  return <form className="card mx-auto max-w-md space-y-4" onSubmit={async e => {
    e.preventDefault();
    if (!supabase) return setMsg("Accounts are not connected yet.");
    const password = String(new FormData(e.currentTarget).get("password"));
    const { error } = await supabase.auth.updateUser({ password });
    setMsg(error ? error.message : "Password updated.");
  }}>
    <h1>New password</h1>
    <label className="block">Password<input name="password" type="password" required minLength={10} autoComplete="new-password" className="field" /></label>
    <button className="btn btn-primary w-full">Save</button>
    <p role="status" className="text-gold">{msg}</p>
  </form>;
}
