"use server";

import { redirect } from "next/navigation";
import { defaultLocale, hasLocale } from "@/i18n/config";
import { createClient } from "@/lib/supabase/server";

export async function saveProfile(formData: FormData) {
  const langValue = String(formData.get("lang") ?? "");
  const lang = hasLocale(langValue) ? langValue : defaultLocale;

  const role = String(formData.get("role") ?? "");
  if (role !== "teacher" && role !== "student") redirect(`/${lang}/onboarding`);
  const institution =
    String(formData.get("institution") ?? "").trim().slice(0, 120) || null;

  // Re-check the session here: never trust the form for who the user is.
  const supabase = await createClient();
  if (!supabase) redirect(`/${lang}/login`);
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect(`/${lang}/login`);

  const { error } = await supabase
    .from("profiles")
    .update({ role, institution, preferred_language: lang })
    .eq("id", user.id);
  if (error) throw new Error(`Could not save profile: ${error.message}`);

  redirect(`/${lang}/dashboard`);
}
