import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = (await getDictionary(lang)).home;

  return (
    <>
      <section className="bg-gradient-to-b from-wild-50 to-background">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-20 sm:py-28">
          <h1 className="max-w-2xl text-4xl font-bold leading-tight text-wild-900 sm:text-5xl">
            {t.heroTitle}
          </h1>
          <p className="max-w-xl text-lg leading-8 text-wild-800">
            {t.heroText}
          </p>
          <Link
            href={`/${lang}/login`}
            className="rounded-xl bg-wild-600 px-6 py-3 text-lg font-semibold text-white shadow-sm hover:bg-wild-700"
          >
            {t.ctaStart}
          </Link>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-16">
        <h2 className="mb-6 text-2xl font-semibold text-wild-900">
          {t.subjectsTitle}
        </h2>
        <div className="grid gap-6 sm:grid-cols-2">
          <SubjectCard
            title={t.biologyTitle}
            text={t.biologyText}
            badge="🌿"
            tone="bg-wild-100"
          />
          <SubjectCard
            title={t.ictTitle}
            text={t.ictText}
            badge="💻"
            tone="bg-sun-400/30"
          />
        </div>
      </section>
    </>
  );
}

function SubjectCard({
  title,
  text,
  badge,
  tone,
}: {
  title: string;
  text: string;
  badge: string;
  tone: string;
}) {
  return (
    <article className="rounded-2xl border border-wild-100 bg-white p-6 shadow-sm">
      <div
        aria-hidden
        className={`mb-4 grid h-12 w-12 place-items-center rounded-xl text-2xl ${tone}`}
      >
        {badge}
      </div>
      <h3 className="mb-2 text-xl font-semibold text-wild-900">{title}</h3>
      <p className="leading-7 text-wild-800">{text}</p>
    </article>
  );
}
