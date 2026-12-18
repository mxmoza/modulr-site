import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { ShopBrowser } from "@/components/shop/ShopBrowser";

export async function generateMetadata({ params }: PageProps<"/[lang]/boutique">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = getDictionary(lang);
  return pageMetadata({ locale: lang, path: "boutique", title: d.shop.title, description: d.shop.intro });
}

export default async function ShopPage({ params }: PageProps<"/[lang]/boutique">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang);
  return (
    <>
      <PageHeader title={d.shop.title} intro={d.shop.intro} />
      <div className="mx-auto max-w-7xl px-5 py-10 sm:py-14 lg:px-8">
        <ShopBrowser locale={lang} />
      </div>
    </>
  );
}
