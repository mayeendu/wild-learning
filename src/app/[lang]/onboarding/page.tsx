import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import { hasLocale, type Locale } from "@/i18n/config";
import { getDictionary, type Dictionary } from "@/i18n/dictionaries";
import { requireUser } from "@/lib/auth";
import { saveProfile } from "./actions";

export default async function OnboardingPage({
  params,
}: PageProps<"/[lang]/onboarding">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <div className="flex flex-1 items-center justify-center px-4 py-16">
      <div className="w-full max-w-md rounded-2xl border border-wild-100 bg-white p-8 shadow-sm">
        <h1 className="mb-6 text-2xl font-bold text-wild-900">
          {dict.onboarding.title}
        </h1>
        <Suspense fallback={<p className="text-wild-800">{dict.dashboard.loading}</p>}>
          <OnboardingForm lang={lang} dict={dict} />
        </Suspense>
      </div>
    </div>
  );
}

async function OnboardingForm({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const user = await requireUser(lang);
  if (user.role) redirect(`/${lang}/dashboard`);
  const t = dict.onboarding;

  return (
    <form action={saveProfile} className="flex flex-col gap-5">
      <input type="hidden" name="lang" value={lang} />
      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 font-medium text-wild-900">{t.roleLabel}</legend>
        <label className="flex items-center gap-3 rounded-xl border border-wild-200 p-3 has-checked:border-wild-600 has-checked:bg-wild-50">
          <input type="radio" name="role" value="teacher" required defaultChecked />
          {t.teacher}
        </label>
        <label className="flex items-center gap-3 rounded-xl border border-wild-200 p-3 has-checked:border-wild-600 has-checked:bg-wild-50">
          <input type="radio" name="role" value="student" />
          {t.student}
        </label>
      </fieldset>
      <label className="flex flex-col gap-2">
        <span className="font-medium text-wild-900">{t.institutionLabel}</span>
        <input
          name="institution"
          maxLength={120}
          placeholder={t.institutionPlaceholder}
          defaultValue={user.institution ?? ""}
          className="rounded-xl border border-wild-200 px-3 py-2"
        />
      </label>
      <button
        type="submit"
        className="rounded-xl bg-wild-600 py-3 font-semibold text-white hover:bg-wild-700"
      >
        {t.save}
      </button>
    </form>
  );
}
