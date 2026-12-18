import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/legal/LegalPage";

export async function generateMetadata({ params }: PageProps<"/[lang]/livraison-retours">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const doc = getDictionary(lang).legal.shipping;
  return pageMetadata({ locale: lang, path: "livraison-retours", title: doc.title, description: doc.sections[0].p });
}

export default async function Page({ params }: PageProps<"/[lang]/livraison-retours">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <LegalPage doc={getDictionary(lang).legal.shipping} locale={lang} />;
}
