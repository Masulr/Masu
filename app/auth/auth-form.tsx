"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function AuthForm() {
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    setError("");

    try {
      const supabase = createClient();
      if (mode === "signup") {
        const { data, error: authError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            emailRedirectTo: window.location.origin + "/auth",
          },
        });
        if (authError) throw authError;
        if (data.session) {
          router.push("/");
          router.refresh();
        } else {
          setMessage("Account created. Check your email for the confirmation link, then return here to sign in.");
        }
      } else {
        const { error: authError } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (authError) throw authError;
        router.push("/");
        router.refresh();
      }
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col px-6 py-8">
      <Link href="/" className="text-2xl font-black tracking-[0.2em]">MASU</Link>
      <section className="my-auto py-16">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--accent)]">Your MASU account</p>
        <h1 className="mt-3 text-4xl font-semibold">{mode === "signin" ? "Welcome back" : "Create your account"}</h1>
        <p className="mt-4 leading-7 text-neutral-600">Sign in to your account or join the MASU global marketplace.</p>

        <div className="mt-8 grid grid-cols-2 rounded-full bg-neutral-100 p-1 text-sm font-semibold">
          <button type="button" onClick={() => { setMode("signin"); setMessage(""); setError(""); }} className={`rounded-full px-4 py-3 ${mode === "signin" ? "bg-white shadow-sm" : "text-neutral-500"}`}>Sign in</button>
          <button type="button" onClick={() => { setMode("signup"); setMessage(""); setError(""); }} className={`rounded-full px-4 py-3 ${mode === "signup" ? "bg-white shadow-sm" : "text-neutral-500"}`}>Create account</button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <label className="block text-sm font-medium">Email address
            <input type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} className="mt-2 w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 outline-none focus:border-neutral-900" placeholder="you@example.com" />
          </label>
          <label className="block text-sm font-medium">Password
            <input type="password" autoComplete={mode === "signin" ? "current-password" : "new-password"} minLength={8} required value={password} onChange={(event) => setPassword(event.target.value)} className="mt-2 w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 outline-none focus:border-neutral-900" placeholder="At least 8 characters" />
          </label>
          {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          {message && <p role="status" className="rounded-xl bg-green-50 p-3 text-sm text-green-800">{message}</p>}
          <button disabled={busy} className="w-full rounded-full bg-neutral-900 px-6 py-4 text-sm font-semibold text-white disabled:opacity-60">
            {busy ? "Please wait…" : mode === "signin" ? "Sign in" : "Create account"}
          </button>
        </form>
        <p className="mt-5 text-xs leading-5 text-neutral-500">Your account is secured by Supabase. Never share your password or email confirmation link with anyone.</p>
        <Link href="/" className="mt-8 inline-block text-sm font-semibold underline">Back to home</Link>
      </section>
    </main>
  );
}
