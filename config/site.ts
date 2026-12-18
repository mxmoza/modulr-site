/**
 * Infos de la compagnie — tout ce qui identifie la marque est ici.
 * Change le nom, le courriel ou les réseaux ici et tout le site suit.
 * Les valeurs « [À COMPLÉTER] » s'affichent telles quelles sur le site
 * pour qu'on les repère facilement.
 */
export const TODO = "[À COMPLÉTER]";

export const site = {
  name: "MODULR",
  /** Pas de slogan pour l'instant. Mets une chaîne par langue pour l'activer. */
  slogan: null as null | { fr: string; en: string },
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  city: TODO,
  province: "Québec",
  country: "CA",
  email: TODO,
  instagram: { handle: TODO, url: "" },
  tiktok: { handle: TODO, url: "" },
  currency: "CAD",
} as const;

/** Mode de commande : "email" (phase 1) ou "stripe" (phase 2). */
export const checkoutMode: "email" | "stripe" =
  process.env.NEXT_PUBLIC_CHECKOUT_MODE === "stripe" ? "stripe" : "email";

/** Date affichée en haut des pages légales. Mets-la à jour quand tu les modifies. */
export const legalUpdated = "2026-12-18";
