import "server-only";
import Stripe from "stripe";

let client: Stripe | null = null;

/** Retourne le client Stripe, ou null si le paiement n'est pas activé. */
export function getStripe(): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY;
  if (process.env.NEXT_PUBLIC_CHECKOUT_MODE !== "stripe" || !key) return null;
  client ??= new Stripe(key);
  return client;
}
