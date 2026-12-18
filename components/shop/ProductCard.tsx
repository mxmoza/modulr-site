import Link from "next/link";
import type { Product } from "@/data/products";
import { getDictionary, href, t, type Locale } from "@/lib/i18n";
import { ProductVisual } from "../ProductVisual";
import { StatusBadge } from "../StatusBadge";
import { Price } from "../Price";

export function ProductCard({ product, locale }: { product: Product; locale: Locale }) {
  const d = getDictionary(locale);
  const link = product.categorie === "sur-mesure" ? href(locale, "sur-mesure") : href(locale, `boutique/${product.slug}`);
  return (
    <article className="group relative flex h-full flex-col border border-steel bg-graphite transition-colors hover:border-steel-light">
      <div className="overflow-hidden border-b border-steel bg-carbon">
        <ProductVisual
          src={product.images[0]}
          alt=""
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center justify-between gap-3">
          <StatusBadge statut={product.statut} locale={locale} />
          <span className="text-xs text-ash">{d.shop.categories[product.categorie]}</span>
        </div>
        <h2 className="text-lg font-extrabold uppercase leading-snug tracking-tight">
          <Link href={link} className="after:absolute after:inset-0 focus-visible:outline-none group-has-[:focus-visible]:underline">
            {t(product.nom, locale)}
          </Link>
        </h2>
        <p className="text-sm leading-relaxed text-ash">{t(product.descriptionCourte, locale)}</p>
        <div className="mt-auto flex items-end justify-between gap-3 border-t border-steel pt-4">
          <Price product={product} locale={locale} className="text-xl font-bold" />
          <span className="text-xs text-ash">{t(product.delaiFabrication, locale)}</span>
        </div>
      </div>
    </article>
  );
}
