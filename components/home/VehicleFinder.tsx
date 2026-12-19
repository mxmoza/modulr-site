"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { partsForVehicle, universalParts } from "@/data/products";
import { makesForYear, modelsFor, vehicleYears } from "@/data/vehicles";
import { getDictionary, href, type Locale } from "@/lib/i18n";
import { parseVehicle, saveVehicle, useSavedVehicleRaw } from "@/lib/vehicle-store";
import { ProductCard } from "@/components/shop/ProductCard";

type Draft = { annee?: number | ""; marque?: string; modele?: string };

/**
 * Sélecteur Année → Marque → Modèle.
 * Le véhicule choisi est gardé sur l'appareil ; les pièces dédiées et universelles s'affichent dessous.
 */
export function VehicleFinder({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const f = d.finder;
  const id = useId();
  const saved = parseVehicle(useSavedVehicleRaw());
  const [draft, setDraft] = useState<Draft>({});

  // La sélection en cours prime ; sinon on reprend le véhicule mémorisé.
  const annee = draft.annee !== undefined ? draft.annee : (saved?.annee ?? "");
  const marque = draft.marque !== undefined ? draft.marque : (saved?.marque ?? "");
  const modele = draft.modele !== undefined ? draft.modele : (saved?.modele ?? "");

  const makes = annee ? makesForYear(annee) : [];
  const models = annee && marque ? modelsFor(annee, marque) : [];

  function pickYear(v: string) {
    setDraft({ annee: v ? Number(v) : "", marque: "", modele: "" });
  }
  function pickMake(v: string) {
    setDraft({ annee, marque: v, modele: "" });
  }
  function pickModel(v: string) {
    if (annee && marque && v) {
      saveVehicle({ annee, marque, modele: v });
      setDraft({});
    } else setDraft({ annee, marque, modele: v });
  }
  function reset() {
    saveVehicle(null);
    setDraft({ annee: "", marque: "", modele: "" });
  }

  const active = draft.annee === undefined ? saved : null; // véhicule enregistré et rien en cours
  const dedicated = active ? partsForVehicle(active) : [];
  const universal = universalParts();

  const steps = [
    { n: "01", label: f.year, value: annee ? String(annee) : "", ph: f.chooseYear, options: vehicleYears.map(String), on: pickYear, disabled: false },
    { n: "02", label: f.make, value: marque, ph: f.chooseMake, options: makes, on: pickMake, disabled: !annee },
    { n: "03", label: f.model, value: modele, ph: f.chooseModel, options: models, on: pickModel, disabled: !marque },
  ];

  return (
    <div>
      <div className="grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-3" role="group" aria-label={f.yourVehicle}>
        {steps.map((s) => (
          <div key={s.n} className={`bg-card p-5 transition-colors sm:p-6 ${s.disabled ? "" : "hover:bg-white"}`}>
            <label htmlFor={`${id}-${s.n}`} className="flex items-center gap-3 text-sm font-semibold">
              <span className="mono text-xs text-accent-ink">{s.n}</span>
              {s.label}
            </label>
            <select
              id={`${id}-${s.n}`}
              value={s.value}
              disabled={s.disabled}
              onChange={(e) => s.on(e.target.value)}
              className="field display-tight mt-3 !min-h-14 !border-0 !bg-transparent !px-0 text-xl sm:text-2xl"
            >
              <option value="">{s.ph}</option>
              {s.options.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>

      <div aria-live="polite" className="mt-10">
        {!active ? (
          <p className="text-muted">{f.prompt}</p>
        ) : (
          <div key={`${active.annee}${active.marque}${active.modele}`}>
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink pb-5">
              <div data-reveal>
                <p className="mono text-xs font-semibold text-muted">{f.yourVehicle}</p>
                <p className="display mt-2 text-3xl sm:text-5xl">
                  <span className="tabular text-accent-strong">{active.annee}</span> {active.marque} {active.modele}
                </p>
              </div>
              <button type="button" onClick={reset} className="link-underline text-sm">
                {f.change}
              </button>
            </div>

            <ResultGroup title={f.dedicated} count={dedicated.length} label={f.results}>
              {dedicated.length > 0 ? (
                dedicated.map((p, i) => <ProductCard key={p.id} product={p} locale={locale} delay={i * 90} />)
              ) : (
                <div data-reveal className="flex flex-col justify-between gap-6 rounded-lg border border-dashed border-line-strong bg-card p-6 sm:col-span-2 lg:col-span-3 sm:flex-row sm:items-center">
                  <p className="max-w-xl text-lg">{f.none}</p>
                  <Link href={href(locale, "sur-mesure")} className="btn btn-accent">
                    {f.customCta} <span className="arrow" aria-hidden="true">→</span>
                  </Link>
                </div>
              )}
            </ResultGroup>

            <ResultGroup title={f.universal} count={universal.length} label={f.results}>
              {universal.map((p, i) => (
                <ProductCard key={p.id} product={p} locale={locale} delay={i * 90} />
              ))}
            </ResultGroup>
          </div>
        )}
      </div>
    </div>
  );
}

function ResultGroup({
  title,
  count,
  label,
  children,
}: {
  title: string;
  count: number;
  label: (n: number) => string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-10">
      <div className="mb-5 flex items-baseline justify-between gap-4">
        <h3 className="display-tight text-xl sm:text-2xl">{title}</h3>
        <span className="mono text-xs font-semibold text-muted">{label(count)}</span>
      </div>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">{children}</div>
    </section>
  );
}
