import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, hasLocale } from "@/i18n/config";
import { createClient } from "@/lib/supabase/server";

/** Google sends the user back here with a one-time code. */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const langValue = searchParams.get("lang") ?? "";
  const lang = hasLocale(langValue) ? langValue : defaultLocale;
  const code = searchParams.get("code");

  const supabase = await createClient();
  if (!code || !supabase) {
    return NextResponse.redirect(`${origin}/${lang}/login`);
  }

  const { data, error } = await supabase.auth.exchangeCodeForSession(code);
  if (error || !data.user) {
    return NextResponse.redirect(`${origin}/${lang}/login`);
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", data.user.id)
    .maybeSingle();

  const next = profile?.role ? "dashboard" : "onboarding";
  return NextResponse.redirect(`${origin}/${lang}/${next}`);
}
