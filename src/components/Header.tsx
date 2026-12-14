import Link from "next/link";
import { Suspense } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { getCurrentUser } from "@/lib/auth";
import { LanguageToggle } from "./LanguageToggle";

type Props = { lang: Locale; dict: Dictionary };

export function Header({ lang, dict }: Props) {
  return (
    <header className="border-b border-wild-100 bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link
          href={`/${lang}`}
          className="flex items-center gap-2 text-lg font-bold text-wild-800"
        >
          <span
            aria-hidden
            className="grid h-8 w-8 place-items-center rounded-lg bg-wild-600 text-white"
          >
            W
          </span>
          Wild Learning
        </Link>
        <nav className="flex items-center gap-3 text-sm">
          <LanguageToggle lang={lang} label={dict.header.language} />
          <Suspense fallback={<LoginLink lang={lang} dict={dict} />}>
            <AuthArea lang={lang} dict={dict} />
          </Suspense>
        </nav>
      </div>
    </header>
  );
}

function LoginLink({ lang, dict }: Props) {
  return (
    <Link
      href={`/${lang}/login`}
      className="rounded-lg bg-wild-600 px-4 py-2 font-medium text-white hover:bg-wild-700"
    >
      {dict.header.login}
    </Link>
  );
}

async function AuthArea({ lang, dict }: Props) {
  const user = await getCurrentUser();
  if (!user) return <LoginLink lang={lang} dict={dict} />;

  return (
    <>
      <Link
        href={`/${lang}/dashboard`}
        className="font-medium text-wild-800 hover:underline"
      >
        {dict.header.dashboard}
      </Link>
      <form action={`/auth/signout?lang=${lang}`} method="post">
        <button
          type="submit"
          className="rounded-lg border border-wild-200 px-3 py-2 text-wild-800 hover:bg-wild-50"
        >
          {dict.header.signOut}
        </button>
      </form>
    </>
  );
}
