"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { products, vehicleIndex, type Categorie, type Product } from "@/data/products";
import { getDictionary, href, type Locale } from "@/lib/i18n";
import { ProductCard } from "./ProductCard";

const CATEGORIES: Categorie[] = ["plaques", "grilles", "sur-mesure"];

type Filters = { categorie: Categorie | ""; marque: string; modele: string; annee: string };
const EMPTY: Filters = { categorie: "", marque: "", modele: "", annee: "" };

function fits(p: Product, f: Filters) {
  if (f.categorie && p.categorie !== f.categorie) return false;
  if (!f.marque) return true;
  if (p.vehiculesCompatibles === "universel") return true;
  return p.vehiculesCompatibles.some(
    (v) =>
      v.marque === f.marque &&
      (!f.modele || v.modele === f.modele) &&
      (!f.annee || (Number(f.annee) >= v.annees[0] && Number(f.annee) <= v.annees[1])),
  );
}

export function ShopBrowser({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const index = useMemo(() => vehicleIndex(), []);
  const [f, setF] = useState<Filters>(EMPTY);

  // Filtres partageables dans l'URL (?categorie=grilles&marque=Honda…)
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const cat = q.get("categorie") as Categorie | null;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- lecture initiale de l'URL
    setF({
      categorie: cat && CATEGORIES.includes(cat) ? cat : "",
      marque: q.get("marque") ?? "",
      modele: q.get("modele") ?? "",
      annee: q.get("annee") ?? "",
    });
  }, []);

  useEffect(() => {
    const q = new URLSearchParams();
    Object.entries(f).forEach(([k, v]) => v && q.set(k === "categorie" ? "categorie" : k, v));
    const qs = q.toString();
    window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
  }, [f]);

  const models = index.find((m) => m.marque === f.marque)?.modeles ?? [];
  const years = (() => {
    const range = models.find((m) => m.modele === f.modele)?.annees;
    if (!range) return [];
    return Array.from({ length: range[1] - range[0] + 1 }, (_, i) => range[1] - i);
  })();

  const list = products.filter((p) => fits(p, f));
  const active = f.categorie || f.marque;

  return (
    <div className="grid gap-10 lg:grid-cols-[17rem_1fr] lg:gap-12">
      <aside className="min-w-0 space-y-8 lg:sticky lg:top-24 lg:self-start" aria-label={d.shop.filterVehicle}>
        <fieldset className="min-w-0">
          <legend className="label mb-3">{d.shop.filterCategory}</legend>
          <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:flex-col lg:px-0">
            {(["", ...CATEGORIES] as const).map((c) => (
              <button
                key={c || "all"}
                type="button"
                aria-pressed={f.categorie === c}
                onClick={() => setF((s) => ({ ...s, categorie: c }))}
                className="shrink-0 rounded-[3px] border border-steel px-4 py-2.5 text-left text-sm font-semibold text-ash transition-colors hover:border-steel-light hover:text-titanium aria-pressed:border-violet aria-pressed:bg-violet/10 aria-pressed:text-titanium"
              >
                {c ? d.shop.categories[c] : d.shop.allCategories}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="min-w-0 space-y-3">
          <legend className="label mb-3">{d.shop.filterVehicle}</legend>
          <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-1">
            <label className="block">
              <span className="sr-only">{d.shop.make}</span>
              <select
                className="field"
                value={f.marque}
                onChange={(e) => setF((s) => ({ ...s, marque: e.target.value, modele: "", annee: "" }))}
              >
                <option value="">{d.shop.anyMake}</option>
                {index.map((m) => (
                  <option key={m.marque} value={m.marque}>
                    {m.marque}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="sr-only">{d.shop.model}</span>
              <select
                className="field"
                value={f.modele}
                disabled={!f.marque}
                onChange={(e) => setF((s) => ({ ...s, modele: e.target.value, annee: "" }))}
              >
                <option value="">{d.shop.anyModel}</option>
                {models.map((m) => (
                  <option key={m.modele} value={m.modele}>
                    {m.modele}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="sr-only">{d.shop.year}</span>
              <select
                className="field"
                value={f.annee}
                disabled={!f.modele}
                onChange={(e) => setF((s) => ({ ...s, annee: e.target.value }))}
              >
                <option value="">{d.shop.anyYear}</option>
                {years.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <p className="text-xs leading-relaxed text-ash">{d.shop.vehicleHint}</p>
        </fieldset>

        {active && (
          <button type="button" onClick={() => setF(EMPTY)} className="text-sm font-semibold text-violet underline-offset-4 hover:underline">
            {d.shop.reset}
          </button>
        )}
      </aside>

      <div className="min-w-0">
        <p className="tabular mb-5 text-sm text-ash" aria-live="polite">
          {d.shop.results(list.length)}
        </p>
        {list.length ? (
          <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {list.map((p) => (
              <li key={p.id}>
                <ProductCard product={p} locale={locale} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="border border-dashed border-steel-light p-8">
            <p className="text-ash">{d.shop.empty}</p>
            <Link href={href(locale, "sur-mesure")} className="btn btn-primary mt-5">
              {d.shop.emptyCta}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
