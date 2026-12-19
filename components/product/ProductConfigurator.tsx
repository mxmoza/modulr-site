"use client";

import Link from "next/link";
import { useState } from "react";
import { getProductById } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { getDictionary, href, type Locale } from "@/lib/i18n";
import { defaultSelections, unitPrice, type Selections } from "@/lib/pricing";
import { useCart } from "../cart/CartProvider";

export function ProductConfigurator({ productId, locale }: { productId: string; locale: Locale }) {
  const product = getProductById(productId)!;
  const d = getDictionary(locale);
  const { add } = useCart();
  const [sel, setSel] = useState<Selections>(() => defaultSelections(product));
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const price = unitPrice(product, sel);

  if (price === null) {
    return (
      <div className="space-y-4">
        <p className="text-muted">{product.prix === null ? d.common.onQuote : d.product.notForSale}</p>
        <Link href={href(locale, "sur-mesure")} className="btn btn-primary w-full">
          {d.product.customCta}
        </Link>
      </div>
    );
  }

  return (
    <form
      className="space-y-7"
      onSubmit={(e) => {
        e.preventDefault();
        add(product.id, sel, qty);
        setAdded(true);
      }}
    >
      {product.variantes.map((v) => {
        const hasSwatch = v.options.some((o) => o.pastille);
        return (
          <fieldset key={v.id}>
            <legend className="label mb-3 flex w-full justify-between">
              <span>{v.label[locale]}</span>
              <span className="font-medium text-muted">{v.options.find((o) => o.id === sel[v.id])?.label[locale]}</span>
            </legend>
            <div className={hasSwatch ? "flex flex-wrap gap-2.5" : "grid gap-2 sm:grid-cols-2"}>
              {v.options.map((o) => {
                const checked = sel[v.id] === o.id;
                return (
                  <label
                    key={o.id}
                    className={
                      hasSwatch
                        ? "relative cursor-pointer"
                        : `flex min-h-12 cursor-pointer items-center justify-between gap-3 rounded-[3px] border px-4 py-2.5 text-sm transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent ${checked ? "border-accent bg-accent/10 text-ink" : "border-line text-muted hover:border-line-strong"}`
                    }
                    title={hasSwatch ? o.label[locale] : undefined}
                  >
                    <input
                      type="radio"
                      name={v.id}
                      value={o.id}
                      checked={checked}
                      onChange={() => {
                        setSel((s) => ({ ...s, [v.id]: o.id }));
                        setAdded(false);
                      }}
                      className="peer sr-only"
                    />
                    {hasSwatch ? (
                      <>
                        <span
                          className={`block h-11 w-11 rounded-full border-2 ring-offset-2 ring-offset-paper transition peer-focus-visible:ring-2 peer-focus-visible:ring-accent ${checked ? "border-accent" : "border-line-strong"}`}
                          style={{ background: o.pastille }}
                          aria-hidden="true"
                        />
                        <span className="sr-only">
                          {o.label[locale]}
                          {o.prixDelta ? ` (+${formatPrice(o.prixDelta, locale)})` : ""}
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="font-semibold">{o.label[locale]}</span>
                        {o.prixDelta ? (
                          <span className="tabular shrink-0 text-xs text-muted">+{formatPrice(o.prixDelta, locale)}</span>
                        ) : null}
                      </>
                    )}
                  </label>
                );
              })}
            </div>
          </fieldset>
        );
      })}

      <div className="flex items-end gap-4 border-t border-line pt-6">
        <label className="block">
          <span className="label">{d.product.quantity}</span>
          <input
            type="number"
            min={1}
            max={20}
            value={qty}
            onChange={(e) => setQty(Math.min(20, Math.max(1, Number(e.target.value) || 1)))}
            className="field tabular w-24"
          />
        </label>
        <p className="tabular ml-auto text-right text-3xl font-bold" aria-live="polite">
          {formatPrice(price * qty, locale)}
        </p>
      </div>

      <button type="submit" className="btn btn-primary w-full">
        {d.product.addToCart}
      </button>
      <p role="status" className="min-h-6 text-sm">
        {added && (
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-emerald-700">✓ {d.product.added}</span>
            <Link href={href(locale, "panier")} className="font-semibold text-accent-ink underline underline-offset-4">
              {d.product.viewCart}
            </Link>
          </span>
        )}
      </p>
      <p className="text-xs leading-relaxed text-muted">{d.product.orderNote}</p>
    </form>
  );
}
