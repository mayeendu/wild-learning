import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import { format, hasLocale, type Locale } from "@/i18n/config";
import { getDictionary, type Dictionary } from "@/i18n/dictionaries";
import { requireUser } from "@/lib/auth";

export default async function DashboardPage({
  params,
}: PageProps<"/[lang]/dashboard">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12">
      <Suspense
        fallback={<p className="text-wild-800">{dict.dashboard.loading}</p>}
      >
        <Dashboard lang={lang} dict={dict} />
      </Suspense>
    </div>
  );
}

async function Dashboard({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const user = await requireUser(lang);
  if (!user.role) redirect(`/${lang}/onboarding`);
  const t = dict.dashboard;

  return (
    <>
      <h1 className="mb-8 text-3xl font-bold text-wild-900">
        {format(t.welcome, { name: user.name })}
      </h1>
      <div className="grid gap-6 sm:grid-cols-2">
        <ToolCard title={t.generateTitle} text={t.generateText} soon={t.comingSoon} />
        <ToolCard title={t.quizTitle} text={t.quizText} soon={t.comingSoon} />
      </div>
    </>
  );
}

function ToolCard({ title, text, soon }: { title: string; text: string; soon: string }) {
  return (
    <article className="rounded-2xl border border-dashed border-wild-200 bg-white p-6">
      <div className="mb-2 flex items-center justify-between gap-2">
        <h2 className="text-xl font-semibold text-wild-900">{title}</h2>
        <span className="rounded-full bg-sun-400/30 px-3 py-1 text-sm text-wild-900">
          {soon}
        </span>
      </div>
      <p className="leading-7 text-wild-800">{text}</p>
    </article>
  );
}
