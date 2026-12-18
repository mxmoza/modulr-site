import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/products";
import { getDictionary, hasLocale, href, t, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { HeroBlueprint } from "@/components/home/HeroBlueprint";
import { ProductVisual } from "@/components/ProductVisual";
import { StatusBadge } from "@/components/StatusBadge";
import { Price } from "@/components/Price";

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return pageMetadata({ locale: lang });
}

const gallery = [
  { src: "/images/galerie/galerie-01.svg", fr: "Impression d'un cadre de plaque en ASA", en: "Printing a plate frame in ASA" },
  { src: "/images/galerie/galerie-02.svg", fr: "Aimants néodyme avant encastrement", en: "Neodymium magnets before embedding" },
  { src: "/images/galerie/galerie-03.svg", fr: "Coupe du conduit d'air de la grille", en: "Grille air duct cross-section" },
  { src: "/images/galerie/galerie-04.svg", fr: "Plaque retirée pour une photo de meet", en: "Plate removed for a meet photo" },
  { src: "/images/galerie/galerie-05.svg", fr: "Couches d'impression en PA-CF", en: "PA-CF print layers" },
  { src: "/images/galerie/galerie-06.svg", fr: "Prise de mesures sur un pare-chocs", en: "Measuring a bumper" },
];

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang);
  const featured = products.filter((p) => p.vedette);

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="bg-blueprint relative overflow-hidden border-b border-steel">
        <div className="mx-auto grid max-w-7xl items-center gap-6 px-5 pb-12 pt-10 sm:pt-14 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:pb-20 lg:pt-20">
          <div className="lg:col-span-6">
            <p className="rule-label mb-6">{lang === "fr" ? "Impression 3D automobile" : "Automotive 3D printing"}</p>
            <h1 className="display text-[2.15rem] sm:text-5xl xl:text-[3.4rem]">{d.home.heroTitle}</h1>
            <p className="mt-6 max-w-[34rem] text-base leading-relaxed text-ash sm:text-lg">{d.home.heroText}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href={href(lang, "boutique")} className="btn btn-primary">
                {d.home.heroShop}
              </Link>
              <Link href={href(lang, "sur-mesure")} className="btn btn-ghost">
                {d.home.heroCustom}
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <HeroBlueprint locale={lang} caption={d.home.heroCaption} />
          </div>
        </div>
      </section>

      {/* ===== PRODUITS VEDETTES ===== */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:py-24 lg:px-8" aria-labelledby="vedettes">
        <SectionHead id="vedettes" title={d.home.featuredTitle} text={d.home.featuredText} />
        <div className="mt-10 space-y-6 sm:mt-14">
          {featured.map((p, i) => (
            <article
              key={p.id}
              className="crop-marks group grid overflow-hidden border border-steel bg-graphite md:grid-cols-2"
            >
              <Link
                href={href(lang, `boutique/${p.slug}`)}
                className={`block bg-carbon md:[&_img]:h-full md:[&_img]:object-cover ${i % 2 ? "md:order-2" : ""}`}
                tabIndex={-1}
                aria-hidden="true"
              >
                <ProductVisual src={p.images[0]} alt="" sizes="(min-width: 768px) 50vw, 100vw" />
              </Link>
              <div className="flex flex-col justify-between gap-8 p-6 sm:p-10">
                <div>
                  <div className="mb-4 flex flex-wrap items-center gap-3">
                    <StatusBadge statut={p.statut} locale={lang} />
                    <span className="tabular text-xs text-ash">{p.id}</span>
                  </div>
                  <h3 className="text-2xl font-extrabold uppercase leading-tight tracking-tight sm:text-3xl">
                    <Link href={href(lang, `boutique/${p.slug}`)} className="hover:text-violet">
                      {t(p.nom, lang)}
                    </Link>
                  </h3>
                  <p className="mt-4 max-w-md leading-relaxed text-ash">{t(p.descriptionCourte, lang)}</p>
                </div>
                {p.cotes && (
                  <dl className="flex flex-wrap border-l border-t border-steel text-sm">
                    {p.cotes.map((c) => (
                      <div key={c.valeur} className="min-w-[45%] flex-1 border-b border-r border-steel px-3 py-2.5 sm:min-w-0">
                        <dt className="text-xs text-ash">{t(c.label, lang)}</dt>
                        <dd className="tabular mt-0.5 font-semibold">{c.valeur}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-steel pt-6">
                  <Price product={p} locale={lang} className="text-2xl font-bold" />
                  <Link href={href(lang, `boutique/${p.slug}`)} className="btn btn-ghost">
                    {d.common.seeProduct}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ===== COMMENT ÇA MARCHE ===== */}
      <section className="border-y border-steel bg-graphite" aria-labelledby="processus">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:py-24 lg:px-8">
          <SectionHead id="processus" title={d.home.howTitle} />
          <ol className="mt-12 grid gap-0 md:grid-cols-4">
            {d.home.how.map((step, i) => (
              <li key={step.title} className="relative border-l border-steel pb-10 pl-8 md:border-l-0 md:border-t md:pb-0 md:pl-0 md:pr-8 md:pt-8">
                <span
                  aria-hidden="true"
                  className="absolute -left-[13px] top-0 flex h-[26px] w-[26px] items-center justify-center rounded-full border border-violet bg-carbon text-xs font-bold text-violet md:-top-[13px] md:left-0"
                >
                  {i + 1}
                </span>
                <h3 className="text-lg font-bold">
                  <span className="sr-only">{i + 1}. </span>
                  {step.title}
                </h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-ash">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ===== POURQUOI LA 3D ===== */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:py-24 lg:px-8" aria-labelledby="pourquoi">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead id="pourquoi" title={d.home.whyTitle} />
          </div>
          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            {d.home.why.map((w, i) => (
              <div key={w.title}>
                <WhyIcon index={i} />
                <h3 className="mt-5 text-xl font-extrabold uppercase tracking-tight">{w.title}</h3>
                <p className="mt-2 leading-relaxed text-ash">{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== GALERIE ===== */}
      <section className="border-t border-steel" aria-labelledby="galerie">
        <div className="mx-auto max-w-7xl px-5 pt-16 sm:pt-24 lg:px-8">
          <SectionHead id="galerie" title={d.home.galleryTitle} text={d.home.galleryText} />
        </div>
        <ul className="mx-auto mt-10 flex max-w-7xl snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-16 sm:pb-24 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-8">
          {gallery.map((g) => (
            <li key={g.src} className="w-[78%] shrink-0 snap-start sm:w-[45%] lg:w-auto">
              <figure className="border border-steel bg-graphite">
                <ProductVisual src={g.src} alt={g[lang as Locale]} sizes="(min-width: 1024px) 33vw, 80vw" />
                <figcaption className="border-t border-steel px-4 py-3 text-sm text-ash">{g[lang as Locale]}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      {/* ===== APPEL À L'ACTION ===== */}
      <section className="bg-blueprint border-t border-steel">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-8 px-5 py-16 sm:py-24 lg:flex-row lg:items-end lg:justify-between lg:px-8">
          <div className="max-w-2xl">
            <span className="slashes mb-6" aria-hidden="true" />
            <h2 className="display text-3xl sm:text-5xl">{d.home.ctaTitle}</h2>
            <p className="mt-5 text-lg text-ash">{d.home.ctaText}</p>
          </div>
          <Link href={href(lang, "sur-mesure")} className="btn btn-primary w-full sm:w-auto">
            {d.home.ctaButton}
          </Link>
        </div>
      </section>
    </>
  );
}

function SectionHead({ id, title, text }: { id: string; title: string; text?: string }) {
  return (
    <div className="max-w-2xl">
      <h2 id={id} className="display text-3xl sm:text-4xl">
        {title}
      </h2>
      {text && <p className="mt-4 text-lg leading-relaxed text-ash">{text}</p>}
    </div>
  );
}

/** Pictogrammes en trait CAO pour « Pourquoi la 3D ». */
function WhyIcon({ index }: { index: number }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.5 };
  return (
    <svg viewBox="0 0 64 48" className="h-12 w-16 text-violet" aria-hidden="true">
      {index === 0 && (
        <g {...common}>
          <path d="M6 40 L22 10 L40 10 L56 40 Z" />
          <path d="M6 44 H56" strokeDasharray="2 3" />
          <path d="M6 42 V46 M56 42 V46" />
          <circle cx="31" cy="27" r="6" />
        </g>
      )}
      {index === 1 && (
        <g {...common}>
          <rect x="6" y="10" width="52" height="28" rx="2" />
          <path d="M6 24 L20 10 M6 38 L34 10 M20 38 L48 10 M34 38 L58 14 M48 38 L58 28" opacity="0.7" />
        </g>
      )}
      {index === 2 && (
        <g {...common}>
          <circle cx="32" cy="26" r="18" />
          <path d="M32 26 L44 16" strokeWidth="2.2" />
          <path d="M18 34 A18 18 0 0 1 46 34" strokeDasharray="2 3" />
          <circle cx="32" cy="26" r="2.5" fill="currentColor" />
        </g>
      )}
    </svg>
  );
}
