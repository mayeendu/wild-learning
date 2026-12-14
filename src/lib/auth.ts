import "server-only";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { Locale } from "@/i18n/config";

export type Role = "teacher" | "student";

export type CurrentUser = {
  id: string;
  name: string;
  role: Role | null;
  institution: string | null;
};

/**
 * The signed-in user with their profile, or null when signed out.
 * Reads cookies: call it only inside a <Suspense> boundary.
 */
export async function getCurrentUser(): Promise<CurrentUser | null> {
  const supabase = await createClient();
  if (!supabase) return null;

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("name, role, institution")
    .eq("id", user.id)
    .maybeSingle();

  return {
    id: user.id,
    name:
      profile?.name ??
      (user.user_metadata?.full_name as string | undefined) ??
      user.email ??
      "",
    role: (profile?.role as Role | null) ?? null,
    institution: profile?.institution ?? null,
  };
}

/** The signed-in user, or a redirect to the login page. */
export async function requireUser(lang: Locale): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) redirect(`/${lang}/login`);
  return user;
}
