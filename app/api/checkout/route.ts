import { NextResponse } from "next/server";
import { site } from "@/config/site";
import { describeSelections, priceCart } from "@/lib/pricing";
import { getStripe } from "@/lib/stripe";

/**
 * PHASE 2 — Paiement Stripe Checkout (désactivé par défaut).
 * Activé seulement si NEXT_PUBLIC_CHECKOUT_MODE=stripe et STRIPE_SECRET_KEY sont définis.
 * Voir le README, section « Activer le paiement Stripe ».
 */
export async function POST(request: Request) {
  const stripe = getStripe();
  if (!stripe) return NextResponse.json({ error: "stripe_disabled" }, { status: 501 });

  const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
  const locale = body.locale === "en" ? "en" : "fr";
  const lines = priceCart(body.items);
  if (!lines) return NextResponse.json({ error: "invalid_cart" }, { status: 400 });

  const origin = request.headers.get("origin") ?? site.url;
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    locale: locale === "fr" ? "fr-CA" : "en",
    line_items: lines.map((l) => ({
      quantity: l.qty,
      price_data: {
        currency: "cad",
        unit_amount: Math.round(l.unit * 100),
        product_data: {
          name: l.product.nom[locale],
          description: describeSelections(l.product, l.selections, locale) || undefined,
          metadata: { productId: l.product.id, ...l.selections },
        },
      },
    })),
    shipping_address_collection: { allowed_countries: ["CA"] },
    phone_number_collection: { enabled: true },
    // Active Stripe Tax dans ton tableau de bord pour calculer TPS/TVQ automatiquement.
    automatic_tax: { enabled: process.env.STRIPE_AUTOMATIC_TAX === "true" },
    success_url: `${origin}/${locale}/panier?paiement=reussi&session={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/${locale}/panier`,
  });

  return NextResponse.json({ url: session.url });
}
