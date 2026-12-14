import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { GoogleButton } from "./GoogleButton";

export default async function LoginPage({ params }: PageProps<"/[lang]/login">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = (await getDictionary(lang)).login;

  return (
    <div className="flex flex-1 items-center justify-center px-4 py-16">
      <div className="w-full max-w-sm rounded-2xl border border-wild-100 bg-white p-8 shadow-sm">
        <h1 className="mb-2 text-2xl font-bold text-wild-900">{t.title}</h1>
        <p className="mb-6 text-wild-800">{t.subtitle}</p>
        <GoogleButton
          lang={lang}
          label={t.google}
          errorText={t.error}
          notConfiguredText={t.notConfigured}
        />
      </div>
    </div>
  );
}
