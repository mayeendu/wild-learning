import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, hasLocale } from "@/i18n/config";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const langValue = searchParams.get("lang") ?? "";
  const lang = hasLocale(langValue) ? langValue : defaultLocale;

  const supabase = await createClient();
  if (supabase) await supabase.auth.signOut();

  // 303 turns the POST into a GET on the home page.
  return NextResponse.redirect(`${origin}/${lang}`, { status: 303 });
}
