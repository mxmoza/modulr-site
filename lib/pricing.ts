import { getProductById, type Product } from "@/data/products";
import type { Locale } from "./i18n";

export type Selections = Record<string, string>;

/** Sélection par défaut : la première option de chaque variante. */
export function defaultSelections(product: Product): Selections {
  return Object.fromEntries(product.variantes.map((v) => [v.id, v.options[0].id]));
}

/**
 * Calcule le prix unitaire à partir du catalogue.
 * Retourne null si le produit n'est pas vendable en ligne
 * ou si une option est invalide (protège contre un panier trafiqué).
 */
export function unitPrice(product: Product, selections: Selections): number | null {
  if (product.prix === null || product.statut === "bientôt") return null;
  let total = product.prix;
  for (const variante of product.variantes) {
    const option = variante.options.find((o) => o.id === selections[variante.id]);
    if (!option) return null;
    total += option.prixDelta ?? 0;
  }
  return Math.round(total * 100) / 100;
}

/** Texte lisible des options choisies, ex. « Arrière / Noir mat / Sans verrou ». */
export function describeSelections(product: Product, selections: Selections, locale: Locale): string {
  return product.variantes
    .map((v) => v.options.find((o) => o.id === selections[v.id])?.label[locale])
    .filter(Boolean)
    .join(" / ");
}

export type CartLine = { productId: string; selections: Selections; qty: number };

export type PricedLine = CartLine & {
  product: Product;
  unit: number;
  total: number;
};

/** Revalide un panier reçu du navigateur avec les prix officiels du catalogue. */
export function priceCart(lines: unknown): PricedLine[] | null {
  if (!Array.isArray(lines) || lines.length === 0 || lines.length > 50) return null;
  const out: PricedLine[] = [];
  for (const raw of lines) {
    if (typeof raw !== "object" || raw === null) return null;
    const { productId, selections, qty } = raw as Record<string, unknown>;
    if (typeof productId !== "string" || typeof selections !== "object" || selections === null) return null;
    if (typeof qty !== "number" || !Number.isInteger(qty) || qty < 1 || qty > 20) return null;
    const product = getProductById(productId);
    if (!product) return null;
    const sel = selections as Selections;
    const unit = unitPrice(product, sel);
    if (unit === null) return null;
    out.push({ productId, selections: sel, qty, product, unit, total: Math.round(unit * qty * 100) / 100 });
  }
  return out;
}

export const cartSubtotal = (lines: { total: number }[]) =>
  Math.round(lines.reduce((s, l) => s + l.total, 0) * 100) / 100;
