import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/legal/LegalPage";

export async function generateMetadata({ params }: PageProps<"/[lang]/confidentialite">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const doc = getDictionary(lang).legal.privacy;
  return pageMetadata({ locale: lang, path: "confidentialite", title: doc.title, description: doc.sections[0].p });
}

export default async function Page({ params }: PageProps<"/[lang]/confidentialite">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <LegalPage doc={getDictionary(lang).legal.privacy} locale={lang} />;
}
