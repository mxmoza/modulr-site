import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { CartView } from "@/components/cart/CartView";

export async function generateMetadata({ params }: PageProps<"/[lang]/panier">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return { ...pageMetadata({ locale: lang, path: "panier", title: getDictionary(lang).cart.title }), robots: { index: false } };
}

export default async function CartPage({ params }: PageProps<"/[lang]/panier">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang);
  return (
    <div className="mx-auto max-w-[1440px] px-5 sm:px-8 py-10 sm:py-14 lg:px-14">
      <h1 className="display mb-8 text-4xl sm:mb-10 sm:text-5xl">{d.cart.title}</h1>
      <CartView locale={lang} />
    </div>
  );
}
