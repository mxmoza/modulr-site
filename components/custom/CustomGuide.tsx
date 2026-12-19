import { site } from "@/config/site";
import { getDictionary, type Locale } from "@/lib/i18n";

/**
 * Guide « Préparer votre demande » : quelles photos prendre, quelles mesures relever,
 * et comment les envoyer (formulaire ou courriel). Le courriel vient de config/site.ts.
 */
export function CustomGuide({ locale }: { locale: Locale }) {
  const c = getDictionary(locale).custom;
  const hasEmail = site.email.includes("@");
  const mailto = hasEmail
    ? `mailto:${site.email}?subject=${encodeURIComponent(c.emailSubject)}&body=${encodeURIComponent(c.emailBody)}`
    : undefined;

  return (
    <section aria-labelledby="guide-titre" className="border-b border-line">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20 lg:px-14">
        <div className="mb-12 grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <p data-reveal className="eyebrow mb-5">{c.guideEyebrow}</p>
            <h2 id="guide-titre" data-reveal className="display text-4xl sm:text-6xl">
              {c.guideTitle}
            </h2>
          </div>
          <p data-reveal className="max-w-md text-lg leading-relaxed text-muted lg:justify-self-end">
            {c.guideIntro}
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {/* 01 — Photos */}
          <article data-reveal className="flex flex-col rounded-lg border border-line bg-card p-7">
            <span className="mono text-xs font-semibold text-accent-ink">01</span>
            <h3 className="display-tight mt-3 text-2xl">{c.photosTitle}</h3>
            <ul className="mt-5 space-y-3">
              {c.photosList.map((item) => (
                <li key={item} className="flex gap-3 text-[0.95rem] leading-snug">
                  <svg viewBox="0 0 16 16" className="mt-0.5 h-4 w-4 shrink-0 text-accent-strong" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M3 8.5l3 3 7-7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </article>

          {/* 02 — Mesures */}
          <article data-reveal style={{ "--delay": "100ms" } as React.CSSProperties} className="flex flex-col rounded-lg border border-line bg-card p-7">
            <span className="mono text-xs font-semibold text-accent-ink">02</span>
            <h3 className="display-tight mt-3 text-2xl">{c.measuresTitle}</h3>
            <p className="mt-2 text-sm text-muted">{c.measuresIntro}</p>
            <figure className="mt-5">
              <MeasureDiagram keys={c.measures.map((m) => m.key)} />
              <figcaption className="sr-only">{c.figCaption}</figcaption>
            </figure>
            <dl className="mt-4 grid grid-cols-[2rem_1fr] gap-x-2 gap-y-1.5 text-sm">
              {c.measures.map((m) => (
                <div key={m.id} className="contents">
                  <dt className="mono font-semibold text-accent-ink">{m.key}</dt>
                  <dd>{m.label}</dd>
                </div>
              ))}
            </dl>
          </article>

          {/* 03 — Envoi */}
          <article data-reveal style={{ "--delay": "200ms" } as React.CSSProperties} className="flex flex-col justify-between gap-8 rounded-lg bg-night p-7 text-snow">
            <div>
              <span className="mono text-xs font-semibold text-accent">03</span>
              <h3 className="display-tight mt-3 text-2xl">{c.sendTitle}</h3>
              <p className="mt-4 leading-relaxed text-fog">{c.sendText}</p>
            </div>
            <div className="space-y-3">
              <a href="#demande" className="btn btn-light w-full">
                {c.formTitle} <span className="arrow" aria-hidden="true">↓</span>
              </a>
              {mailto ? (
                <a href={mailto} className="btn w-full border border-night-line text-snow hover:border-snow">
                  {c.sendEmail} <span className="arrow" aria-hidden="true">→</span>
                </a>
              ) : (
                <p className="mono rounded-[14px] border border-dashed border-night-line px-4 py-3.5 text-center text-xs text-fog">
                  {c.sendEmail} · {site.email}
                </p>
              )}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

/** Schéma d'une pièce avec ses cotes : largeur, hauteur, profondeur, entraxe et diamètre des trous. */
function MeasureDiagram({ keys }: { keys: string[] }) {
  const [L, H, P, E, D] = keys;
  const t = { fontFamily: "var(--font-jetbrains), monospace", fontSize: 13, fontWeight: 600, fill: "#6d28d9" } as const;
  return (
    <svg viewBox="0 0 320 210" className="h-auto w-full rounded-md bg-paper" aria-hidden="true">
      {/* pièce en perspective */}
      <g fill="none" stroke="#0f1012" strokeWidth="1.6" strokeLinejoin="round">
        <path d="M60 70 L220 70 L260 40 L100 40 Z" fill="#eae9e4" />
        <path d="M60 70 L60 150 L220 150 L220 70" fill="#fbfaf8" />
        <path d="M220 150 L260 120 L260 40" fill="#eae9e4" />
        <circle cx="95" cy="110" r="9" />
        <circle cx="185" cy="110" r="9" />
      </g>
      {/* cotes */}
      <g stroke="#8b5cf6" strokeWidth="1.2" fill="none">
        <path d="M60 172 H220 M60 166 V178 M220 166 V178" />
        <path d="M38 70 V150 M32 70 H44 M32 150 H44" />
        <path d="M234 162 L272 132 M229 157 L239 167 M267 127 L277 137" />
        <path d="M95 128 V136 M185 128 V136 M95 132 H185" strokeDasharray="3 3" />
        <path d="M104 102 L118 88" />
      </g>
      <text x="140" y="194" textAnchor="middle" {...t}>{L}</text>
      <text x="22" y="114" textAnchor="middle" {...t}>{H}</text>
      <text x="268" y="160" {...t}>{P}</text>
      <text x="140" y="126" textAnchor="middle" {...t}>{E}</text>
      <text x="121" y="88" {...t}>{D}</text>
    </svg>
  );
}
