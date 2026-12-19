import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { getDictionary, type Locale } from "@/lib/i18n";

export function Price({ product, locale, className = "" }: { product: Product; locale: Locale; className?: string }) {
  const d = getDictionary(locale);
  if (product.prix === null) return <span className={className}>{d.common.onQuote}</span>;
  return (
    <span className={`tabular whitespace-nowrap ${className}`}>
      {product.prixAPartirDe && <span className="mr-1.5 text-[0.7em] font-medium text-muted">{d.common.from}</span>}
      {formatPrice(product.prix, locale)}
    </span>
  );
}
