"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { AlertTriangle, Loader2 } from "lucide-react";
import { getSupabaseBrowserClient } from "@/lib/supabase/browser";
import { safeAdminNext } from "@/lib/blog/redirect";
import { Button } from "@/components/ui";

export function LoginForm() {
  return (
    <Suspense fallback={<div className="mt-8 h-72 rounded-lg bg-white" aria-hidden />}>
      <Inner />
    </Suspense>
  );
}


function Inner() {
  const params = useSearchParams();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(params.get("error") === "config" ? "Sign-in is not configured on this deployment (Supabase environment variables are missing)." : "");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) return setError("Enter your email and password.");
    const sb = getSupabaseBrowserClient();
    if (!sb) return setError("Sign-in is not configured on this deployment (Supabase environment variables are missing).");
    setBusy(true);
    setError("");
    try {
      const { error: err } = await sb.auth.signInWithPassword({ email: email.trim(), password });
      if (err) {
        const offline = err.name === "AuthRetryableFetchError" || err.status === 0 || /fetch|network/i.test(err.message);
        setError(offline ? "Can't reach the sign-in service. Check your connection and try again." : /invalid login/i.test(err.message) ? "Email or password is incorrect." : /confirm/i.test(err.message) ? "Confirm your email address first, then sign in." : err.message);
        setBusy(false);
        return;
      }
      router.replace(safeAdminNext(params.get("next")));
      router.refresh();
    } catch {
      setError("Can't reach the sign-in service. Check your connection and try again.");
      setBusy(false);
    }
  };

  return (
    <form noValidate onSubmit={submit} className="mt-8 space-y-5 rounded-lg border border-gel-300 bg-white p-6">
      {error && (
        <p role="alert" className="flex gap-2 rounded-md border border-alert-600/40 bg-alert-50 p-3 text-alert-600">
          <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden />
          {error}
        </p>
      )}
      <div>
        <label htmlFor="email" className="field-label">Email</label>
        <input id="email" type="email" autoComplete="username" className="field" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div>
        <label htmlFor="password" className="field-label">Password</label>
        <input id="password" type="password" autoComplete="current-password" className="field" value={password} onChange={(e) => setPassword(e.target.value)} />
      </div>
      <Button type="submit" disabled={busy} className="w-full">
        {busy && <Loader2 className="size-4 animate-spin" aria-hidden />}
        {busy ? "Signing in…" : "Sign in"}
      </Button>
      <p className="text-sm text-basalt-500">Accounts are created by the site administrator. Ask them to reset your password if you can&apos;t sign in.</p>
    </form>
  );
}
