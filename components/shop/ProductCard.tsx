import Link from "next/link";
import { productPath, type Product } from "@/data/products";
import { getDictionary, href, t, type Locale } from "@/lib/i18n";
import { ProductVisual } from "@/components/ProductVisual";
import { Price } from "@/components/Price";

/** Carte produit : grande image, puis nom et prix sur une ligne, compatibilité dessous. */
export function ProductCard({ product, locale, delay = 0 }: { product: Product; locale: Locale; delay?: number }) {
  const d = getDictionary(locale);
  const link = href(locale, productPath(product));
  const fit =
    product.vehiculesCompatibles === "universel"
      ? d.common.universal
      : [...new Set(product.vehiculesCompatibles.map((v) => v.marque))].join(" · ");

  return (
    <article data-reveal className="group" style={{ "--delay": `${delay}ms` } as React.CSSProperties}>
      <Link href={link} data-reveal="print" className="block overflow-hidden rounded-lg bg-night" style={{ "--delay": `${delay + 150}ms` } as React.CSSProperties} tabIndex={-1} aria-hidden="true">
        <ProductVisual
          src={product.images[0]}
          alt=""
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="aspect-[4/3] object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:!scale-[1.05]"
        />
      </Link>
      <div className="mt-4 flex items-start justify-between gap-4">
        <h3 className="font-semibold leading-snug">
          <Link href={link} className="hover:text-accent-ink">
            {t(product.nom, locale)}
          </Link>
        </h3>
        <Price product={product} locale={locale} className="font-[family-name:var(--font-jetbrains)] text-sm font-semibold" />
      </div>
      <p className="mt-1 text-sm text-muted">
        {fit} · {d.common.status[product.statut]}
      </p>
    </article>
  );
}
