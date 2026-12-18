"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getProductById } from "@/data/products";
import { unitPrice, type CartLine, type Selections } from "@/lib/pricing";

const STORAGE_KEY = "modulr-cart-v1";

export type CartItem = CartLine & { key: string };

type CartContextValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  ready: boolean;
  add: (productId: string, selections: Selections, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

const lineKey = (productId: string, selections: Selections) =>
  `${productId}|${Object.keys(selections)
    .sort()
    .map((k) => `${k}=${selections[k]}`)
    .join("&")}`;

/** Garde seulement les lignes encore valides (produit retiré, prix changé…). */
function sanitize(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];
  return raw.flatMap((l) => {
    const product = typeof l?.productId === "string" ? getProductById(l.productId) : undefined;
    if (!product || typeof l.selections !== "object" || unitPrice(product, l.selections) === null) return [];
    const qty = Math.min(20, Math.max(1, Math.floor(Number(l.qty) || 1)));
    return [{ productId: l.productId, selections: l.selections, qty, key: lineKey(l.productId, l.selections) }];
  });
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- lecture unique du localStorage au montage
      setItems(sanitize(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]")));
    } catch {
      setItems([]);
    }
    setReady(true);
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setItems(sanitize(JSON.parse(e.newValue ?? "[]")));
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, ready]);

  const add = useCallback((productId: string, selections: Selections, qty = 1) => {
    const key = lineKey(productId, selections);
    setItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: Math.min(20, i.qty + qty) } : i));
      }
      return [...prev, { key, productId, selections, qty }];
    });
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setItems((prev) => prev.map((i) => (i.key === key ? { ...i, qty: Math.min(20, Math.max(1, qty)) } : i)));
  }, []);

  const remove = useCallback((key: string) => setItems((prev) => prev.filter((i) => i.key !== key)), []);
  const clear = useCallback(() => setItems([]), []);

  const value = useMemo(() => {
    const subtotal = items.reduce((sum, i) => {
      const p = getProductById(i.productId);
      return sum + (p ? (unitPrice(p, i.selections) ?? 0) * i.qty : 0);
    }, 0);
    return {
      items,
      count: items.reduce((n, i) => n + i.qty, 0),
      subtotal: Math.round(subtotal * 100) / 100,
      ready,
      add,
      setQty,
      remove,
      clear,
    };
  }, [items, ready, add, setQty, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart doit être utilisé dans <CartProvider>");
  return ctx;
}
