"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useI18n } from "@/i18n/context";
import { createClient } from "@/lib/supabase/client";

export default function AuthForm({ next }: { next: string }) {
  const { d } = useI18n();
  const a = d.auth;
  const router = useRouter();
  const [mode, setMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    setError(null);
    setInfo(null);
    if (password.length < 8) {
      setError(a.errWeak);
      return;
    }
    setBusy(true);
    const supabase = createClient();
    try {
      if (mode === "up") {
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) {
          setError(/registered|exists/i.test(error.message) ? a.errExists : a.errGeneric);
          return;
        }
        // Without a session the project still requires email confirmation.
        if (!data.session) {
          setInfo(a.checkEmail);
          return;
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) {
          setError(/invalid/i.test(error.message) ? a.errCreds : a.errGeneric);
          return;
        }
      }
      router.push(next);
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="panel flex flex-col gap-3">
      <label className="field">
        {a.email}
        <input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <label className="field">
        {a.password}
        <input
          id="password"
          type="password"
          autoComplete={mode === "up" ? "new-password" : "current-password"}
          required
          minLength={8}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <span className="text-xs opacity-60">{a.passwordHint}</span>
      </label>
      {error && (
        <p role="alert" className="text-sm" style={{ color: "var(--accent)" }}>
          {error}
        </p>
      )}
      {info && (
        <p role="status" className="text-sm">
          {info}
        </p>
      )}
      <button type="submit" className="btn" disabled={busy}>
        {mode === "up" ? a.signUp : a.signIn}
      </button>
      <button
        type="button"
        className="text-sm underline opacity-80"
        onClick={() => {
          setMode(mode === "up" ? "in" : "up");
          setError(null);
          setInfo(null);
        }}
      >
        {mode === "up" ? a.toggleToIn : a.toggleToUp}
      </button>
    </form>
  );
}
