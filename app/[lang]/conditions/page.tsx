import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/legal/LegalPage";

export async function generateMetadata({ params }: PageProps<"/[lang]/conditions">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const doc = getDictionary(lang).legal.terms;
  return pageMetadata({ locale: lang, path: "conditions", title: doc.title, description: doc.sections[0].p });
}

export default async function Page({ params }: PageProps<"/[lang]/conditions">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <LegalPage doc={getDictionary(lang).legal.terms} locale={lang} />;
}
