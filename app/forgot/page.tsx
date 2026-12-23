"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
export default function Forgot() {
  const [msg, setMsg] = useState("");
  return <form className="card mx-auto max-w-md space-y-4" onSubmit={async e => {
    e.preventDefault();
    if (!supabase) return setMsg("Accounts are not connected yet.");
    const email = String(new FormData(e.currentTarget).get("email"));
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${location.origin}/reset` });
    setMsg(error ? error.message : "If that account exists, a reset link has been sent.");
  }}>
    <h1>Reset password</h1>
    <label className="block">Email<input name="email" type="email" required className="field" /></label>
    <button className="btn btn-primary w-full">Send link</button>
    <p role="status" className="text-gold">{msg}</p>
  </form>;
}
