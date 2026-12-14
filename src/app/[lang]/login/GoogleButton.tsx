"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Locale } from "@/i18n/config";

type Props = {
  lang: Locale;
  label: string;
  errorText: string;
  notConfiguredText: string;
};

export function GoogleButton({ lang, label, errorText, notConfiguredText }: Props) {
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function signIn() {
    const supabase = createClient();
    if (!supabase) {
      setMessage(notConfiguredText);
      return;
    }
    setBusy(true);
    const redirectTo = `${window.location.origin}/auth/callback?lang=${lang}`;
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo },
    });
    if (error) {
      setMessage(errorText);
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <button
        type="button"
        onClick={signIn}
        disabled={busy}
        className="flex h-12 items-center justify-center gap-3 rounded-xl border border-wild-200 bg-white font-medium text-wild-900 hover:bg-wild-50 disabled:opacity-60"
      >
        <span aria-hidden className="text-lg font-bold text-wild-600">
          G
        </span>
        {label}
      </button>
      {message && (
        <p role="alert" className="text-sm text-red-700">
          {message}
        </p>
      )}
    </div>
  );
}
