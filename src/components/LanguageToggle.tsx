"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/config";

/** Links to the same page in the other language. */
export function LanguageToggle({ lang, label }: { lang: Locale; label: string }) {
  const pathname = usePathname();
  const other: Locale = lang === "bn" ? "en" : "bn";
  const rest = pathname.split("/").slice(2).join("/");
  const href = `/${other}${rest ? `/${rest}` : ""}`;

  return (
    <Link
      href={href}
      hrefLang={other}
      className="rounded-lg px-3 py-2 text-wild-700 hover:bg-wild-50"
    >
      {label}
    </Link>
  );
}
