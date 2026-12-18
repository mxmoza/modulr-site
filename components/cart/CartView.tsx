"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { checkoutMode } from "@/config/site";
import { getProductById } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { getDictionary, href, t, type Locale } from "@/lib/i18n";
import { describeSelections, unitPrice } from "@/lib/pricing";
import { ProductVisual } from "../ProductVisual";
import { ErrorText, Field, Honeypot, SuccessPanel } from "../forms/FormBits";
import { useCart } from "./CartProvider";

type State = { status: "idle" | "sending" | "error" } | { status: "done"; id: string };

export function CartView({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const { items, subtotal, ready, setQty, remove, clear } = useCart();
  const [state, setState] = useState<State>({ status: "idle" });
  const [delivery, setDelivery] = useState<"shipping" | "pickup">("shipping");

  // Retour de Stripe après un paiement réussi (phase 2)
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    if (q.get("paiement") === "reussi") {
      clear();
      // eslint-disable-next-line react-hooks/set-state-in-effect -- état dérivé de l'URL de retour Stripe
      setState({ status: "done", id: "" });
      window.history.replaceState(null, "", window.location.pathname);
    }
  }, [clear]);

  const payload = () => items.map(({ productId, selections, qty }) => ({ productId, selections, qty }));

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setState({ status: "sending" });
    try {
      const res = await fetch("/api/commande", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locale,
          website: form.get("website"),
          items: payload(),
          customer: Object.fromEntries(["name", "email", "phone", "delivery", "address", "notes"].map((k) => [k, form.get(k)])),
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error);
      clear();
      setState({ status: "done", id: json.id });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setState({ status: "error" });
    }
  }

  async function payWithStripe() {
    setState({ status: "sending" });
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locale, items: payload() }),
      });
      const json = await res.json();
      if (!res.ok || !json.url) throw new Error(json.error);
      window.location.href = json.url;
    } catch {
      setState({ status: "error" });
    }
  }

  if (state.status === "done") {
    return (
      <SuccessPanel title={d.cart.successTitle} text={d.cart.successText(state.id)}>
        <Link href={href(locale, "boutique")} className="btn btn-ghost mt-6">
          {d.cart.emptyCta}
        </Link>
      </SuccessPanel>
    );
  }

  if (!ready) return <div className="h-40 animate-pulse border border-steel bg-graphite" aria-hidden="true" />;

  if (!items.length) {
    return (
      <div className="border border-dashed border-steel-light p-10 text-center">
        <p className="text-lg text-ash">{d.cart.empty}</p>
        <Link href={href(locale, "boutique")} className="btn btn-primary mt-6">
          {d.cart.emptyCta}
        </Link>
      </div>
    );
  }

  const sending = state.status === "sending";

  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <section className="lg:col-span-7" aria-label={d.cart.title}>
        <ul className="divide-y divide-steel border-y border-steel">
          {items.map((item) => {
            const product = getProductById(item.productId)!;
            const unit = unitPrice(product, item.selections) ?? 0;
            return (
              <li key={item.key} className="flex gap-4 py-5">
                <Link href={href(locale, `boutique/${product.slug}`)} className="w-24 shrink-0 border border-steel bg-carbon sm:w-32" tabIndex={-1} aria-hidden="true">
                  <ProductVisual src={product.images[0]} alt="" sizes="128px" />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col gap-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="font-bold leading-snug">
                        <Link href={href(locale, `boutique/${product.slug}`)} className="hover:text-violet">
                          {t(product.nom, locale)}
                        </Link>
                      </h2>
                      <p className="mt-1 text-sm text-ash">{describeSelections(product, item.selections, locale)}</p>
                    </div>
                    <p className="tabular shrink-0 font-bold">{formatPrice(unit * item.qty, locale)}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center border border-steel">
                      <button
                        type="button"
                        className="h-10 w-10 text-lg text-ash hover:text-titanium disabled:opacity-40"
                        onClick={() => setQty(item.key, item.qty - 1)}
                        disabled={item.qty <= 1}
                        aria-label={d.cart.decrease}
                      >
                        −
                      </button>
                      <span className="tabular w-8 text-center text-sm font-semibold" aria-live="polite">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        className="h-10 w-10 text-lg text-ash hover:text-titanium disabled:opacity-40"
                        onClick={() => setQty(item.key, item.qty + 1)}
                        disabled={item.qty >= 20}
                        aria-label={d.cart.increase}
                      >
                        +
                      </button>
                    </div>
                    <button type="button" onClick={() => remove(item.key)} className="py-2 text-sm text-ash underline-offset-4 hover:text-titanium hover:underline">
                      {d.cart.remove}
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="mt-6 flex items-baseline justify-between">
          <p className="text-lg font-semibold">{d.cart.subtotal}</p>
          <p className="tabular text-2xl font-bold">{formatPrice(subtotal, locale)}</p>
        </div>
        <p className="mt-2 text-sm text-ash">{d.cart.taxesNote}</p>
      </section>

      <section className="lg:col-span-5" aria-labelledby="coordonnees">
        <div className="border border-steel bg-graphite p-6 sm:p-8">
          {checkoutMode === "stripe" ? (
            <div className="space-y-4">
              <button type="button" onClick={payWithStripe} disabled={sending} className="btn btn-primary w-full">
                {sending ? d.common.sending : d.cart.payStripe}
              </button>
              {state.status === "error" && <ErrorText>{d.cart.error}</ErrorText>}
            </div>
          ) : (
            <form onSubmit={submit} className="relative space-y-5">
              <h2 id="coordonnees" className="text-xl font-extrabold uppercase tracking-tight">
                {d.cart.checkoutTitle}
              </h2>
              <Honeypot />
              <Field label={d.cart.name} required>
                <input name="name" required autoComplete="name" className="field" />
              </Field>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <Field label={d.cart.email} required>
                  <input name="email" type="email" required autoComplete="email" className="field" />
                </Field>
                <Field label={d.cart.phone} optionalLabel={d.common.optional}>
                  <input name="phone" type="tel" autoComplete="tel" className="field" />
                </Field>
              </div>
              <fieldset>
                <legend className="label">{d.cart.delivery}</legend>
                <div className="grid grid-cols-2 gap-2">
                  {(["shipping", "pickup"] as const).map((m) => (
                    <label
                      key={m}
                      className={`flex min-h-12 cursor-pointer items-center justify-center rounded-[3px] border px-3 text-sm font-semibold has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-violet ${delivery === m ? "border-violet bg-violet/10" : "border-steel text-ash"}`}
                    >
                      <input type="radio" name="delivery" value={m} checked={delivery === m} onChange={() => setDelivery(m)} className="sr-only" />
                      {m === "shipping" ? d.cart.shipping : d.cart.pickup}
                    </label>
                  ))}
                </div>
              </fieldset>
              {delivery === "shipping" && (
                <Field label={d.cart.address} required>
                  <textarea name="address" required rows={3} autoComplete="street-address" className="field" />
                </Field>
              )}
              <Field label={d.cart.notes} optionalLabel={d.common.optional}>
                <textarea name="notes" rows={3} className="field" />
              </Field>
              {state.status === "error" && <ErrorText>{d.cart.error}</ErrorText>}
              <button type="submit" disabled={sending} className="btn btn-primary w-full">
                {sending ? d.common.sending : d.cart.submit}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
