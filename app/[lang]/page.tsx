import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/config/site";
import { getProduct, products, productPath } from "@/data/products";
import { getDictionary, hasLocale, href, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { HeroBlueprint } from "@/components/home/HeroBlueprint";
import { VehicleFinder } from "@/components/home/VehicleFinder";
import { ProcessScroller } from "@/components/home/ProcessScroller";
import { ContactForm } from "@/components/forms/ContactForm";
import { ProductCard } from "@/components/shop/ProductCard";
import { ProductVisual } from "@/components/ProductVisual";
import { LogoMark } from "@/components/Logo";
import { Lines } from "@/components/motion/Lines";
import { Price } from "@/components/Price";

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return pageMetadata({ locale: lang });
}

const wrap = "mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-14";
const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as React.CSSProperties;

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang);
  const h = d.home;
  const plate = getProduct("support-plaque-aimante")!;
  const featured = [...products.filter((p) => p.vedette), ...products.filter((p) => p.categorie === "sur-mesure")];

  return (
    <>
      {/* ================= HERO ================= */}
      <section className={`${wrap} pt-10 sm:pt-14 lg:pt-20`}>
        <p className="eyebrow fade-up">{h.eyebrow}</p>
        <h1 className="display mt-8 text-[14.5vw] sm:text-[11vw] lg:text-[9.2rem] xl:text-[10.5rem]">
          {h.heroLines.map((line, i) => (
            <span key={line} className="print-line" style={{ "--i": i } as React.CSSProperties}>
              <span className="print-text">
                {line}
                {i === h.heroLines.length - 1 && (
                  <span className="ml-[0.04em] inline-block h-[0.16em] w-[0.16em] bg-accent align-baseline" aria-hidden="true" />
                )}
              </span>
              <span className="nozzle" aria-hidden="true">
                <i />
              </span>
            </span>
          ))}
        </h1>
        <div className="mt-10 flex flex-col gap-8 lg:mt-14 lg:flex-row lg:items-end lg:justify-between">
          <p className="fade-up max-w-xl text-balance text-xl font-medium leading-snug sm:text-2xl text-ink/80" style={delay(450)}>
            {h.heroText}
          </p>
          <div className="fade-up flex flex-wrap items-center gap-x-6 gap-y-3" style={delay(550)}>
            <a href="#vehicule" className="btn btn-primary" data-magnetic>
              {h.heroCta} <span className="arrow" aria-hidden="true">→</span>
            </a>
            <Link href={href(lang, "sur-mesure")} className="link-underline">
              {h.heroCustom}
            </Link>
          </div>
        </div>

        <figure className="fade-up mt-12 lg:mt-16" style={delay(700)}>
          <div data-progress className="hero-panel bg-grid-night relative -mx-2 overflow-hidden bg-night px-4 py-10 sm:-mx-4 sm:px-10 sm:py-14 lg:-mx-8">
            <div className="hero-plan mx-auto max-w-4xl">
              <HeroBlueprint locale={lang} caption={h.heroCaption} />
            </div>
            {/* Étiquette « Sur ce véhicule » épinglée sur la pièce */}
            <span className="pulse-dot absolute left-[56%] top-[44%] hidden h-4 w-4 rounded-full border-2 border-white bg-white/30 text-white sm:block" aria-hidden="true" />
            <Link
              href={href(lang, productPath(plate))}
              className="group mt-6 block rounded-xl border border-white/15 bg-white/85 p-4 text-ink backdrop-blur-md transition-colors hover:bg-white sm:absolute sm:right-[8%] sm:top-[36%] sm:mt-0 sm:w-72"
            >
              <span className="mono text-[0.7rem] font-semibold text-muted">{h.heroTag}</span>
              <span className="mt-1.5 block font-semibold leading-snug">{plate.nom[lang]}</span>
              <span className="mt-2 flex items-center justify-between text-sm">
                <Price product={plate} locale={lang} className="text-muted" />
                <span className="font-semibold">
                  {h.heroView} <span className="inline-block transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
                </span>
              </span>
            </Link>
          </div>
          <figcaption className="mono mt-3 flex justify-between gap-4 text-[0.7rem] font-semibold text-muted">
            <span>{h.heroFig}</span>
            <span className="hidden sm:inline">{h.heroFigRight}</span>
          </figcaption>
        </figure>
      </section>

      {/* ================= BANDEAU DÉFILANT ================= */}
      <div className="mt-16 overflow-hidden border-y border-line py-5 sm:mt-24 sm:py-7" aria-label={h.marquee.join(", ")} role="img" data-marquee>
        <div className="flex w-max">
          {[0, 1].map((k) => (
            <ul key={k} className="flex shrink-0 items-center" aria-hidden="true">
              {h.marquee.map((m) => (
                <li key={m} className="flex items-center">
                  <span className="display whitespace-nowrap px-6 text-3xl uppercase sm:px-10 sm:text-5xl">{m}</span>
                  <LogoMark className="h-5 w-auto sm:h-7" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* ================= SÉLECTEUR DE VÉHICULE ================= */}
      <section id="vehicule" className={`${wrap} py-20 sm:py-28`} aria-labelledby="vehicule-titre">
        <div className="mb-12 grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <p data-reveal className="eyebrow mb-6">{d.finder.eyebrow}</p>
            <h2 id="vehicule-titre" className="display text-5xl sm:text-7xl">
              <Lines lines={d.finder.titleLines} />
            </h2>
          </div>
          <p data-reveal className="max-w-md text-lg leading-relaxed text-muted lg:justify-self-end" style={delay(150)}>
            {d.finder.intro}
          </p>
        </div>
        <div data-reveal style={delay(100)}>
          <VehicleFinder locale={lang} />
        </div>
      </section>

      {/* ================= POURQUOI MODULR ================= */}
      <section id="pourquoi" className={`${wrap} pb-20 sm:pb-28`} aria-labelledby="pourquoi-titre">
        <p className="scrub display-tight mb-20 max-w-6xl text-[2rem] leading-[1.08] sm:mb-28 sm:text-5xl lg:text-[4.25rem]" data-progress>
          {h.manifesto.split(" ").map((w, i, all) => (
            <span key={i} className="w" style={{ "--i": i, "--n": all.length } as React.CSSProperties}>
              {w}{" "}
            </span>
          ))}
        </p>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 id="pourquoi-titre" className="display text-5xl sm:text-7xl">
            <Lines lines={[h.whyTitle]} />
          </h2>
          <p data-reveal className="mono text-xs font-semibold text-muted">{h.whyEyebrow}</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
          <article data-reveal className="flex flex-col justify-between overflow-hidden rounded-lg bg-paper-2 p-7 md:col-span-2 lg:row-span-2">
            <CadDrawing />
            <div className="mt-8">
              <h3 className="display-tight text-2xl sm:text-3xl">{h.whyCad.title}</h3>
              <p className="mt-3 max-w-md text-muted">{h.whyCad.text}</p>
            </div>
          </article>
          <WhyCard delayMs={100}>
            <p className="display text-7xl leading-none">
              1<span className="text-accent">+</span>
            </p>
            <div>
              <h3 className="display-tight text-2xl">{h.whyMin.title}</h3>
              <p className="mt-2 text-sm text-muted">{h.whyMin.text}</p>
            </div>
          </WhyCard>
          <WhyCard delayMs={200}>
            <div className="flex items-center gap-2">
              {["#8b5cf6", "#c4b5fd", "#0f1012", "#ffffff", "#9ca3af"].map((c, i) => (
                <span key={c} className="pop h-7 w-7 rounded-full border border-line" style={{ background: c, "--i": i } as React.CSSProperties} />
              ))}
              <span className="mono ml-2 text-xs font-semibold text-muted">#8B5CF6</span>
            </div>
            <div>
              <h3 className="display-tight text-2xl">{h.whyColor.title}</h3>
              <p className="mt-2 text-sm text-muted">{h.whyColor.text}</p>
            </div>
          </WhyCard>
          <article
            data-reveal
            style={delay(300)}
            className="flex min-h-64 flex-col justify-between gap-8 rounded-lg bg-night p-7 text-snow [background-image:repeating-linear-gradient(45deg,rgb(255_255_255/0.035)_0_6px,transparent_6px_12px),repeating-linear-gradient(-45deg,rgb(255_255_255/0.035)_0_6px,transparent_6px_12px)]"
          >
            <p className="mono text-xs font-semibold text-fog">{h.whyCarbon.label}</p>
            <div>
              <h3 className="display-tight text-2xl">{h.whyCarbon.title}</h3>
              <p className="mt-2 text-sm text-fog">{h.whyCarbon.text}</p>
            </div>
          </article>
          <WhyCard delayMs={400}>
            <p className="display text-4xl">{h.whyFit.big}</p>
            <div>
              <h3 className="display-tight text-2xl">{h.whyFit.title}</h3>
              <p className="mt-2 text-sm text-muted">{h.whyFit.text}</p>
            </div>
          </WhyCard>
        </div>
      </section>

      {/* ================= EN VEDETTE ================= */}
      <section id="pieces" className="border-t border-line" aria-labelledby="pieces-titre">
        <div className={`${wrap} py-20 sm:py-28`}>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 id="pieces-titre" className="display text-5xl sm:text-7xl">
              <Lines lines={[h.featuredTitle]} />
            </h2>
            <a data-reveal href="#vehicule" className="link-underline">
              {h.featuredAll}
            </a>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {featured.map((p, i) => (
              <ProductCard key={p.id} product={p} locale={lang} delay={i * 120} />
            ))}
          </div>
        </div>
      </section>

      {/* ================= DU MODÈLE À LA PIÈCE ================= */}
      <section id="processus" className="border-t border-line" aria-label={h.processEyebrow}>
        <div className={`${wrap} py-20 lg:py-0`}>
          <ProcessScroller
            eyebrow={h.processEyebrow}
            steps={h.process.map((s, i) => ({
              ...s,
              src: ["/images/products/support-plaque-aimante-02.svg", "/images/galerie/galerie-01.svg", "/images/galerie/galerie-04.svg"][i],
            }))}
          />
        </div>
      </section>

      {/* ================= SUR MESURE (nuit) ================= */}
      <section id="sur-mesure" className="bg-night text-snow" aria-labelledby="custom-titre">
        <div className={`${wrap} grid gap-14 py-20 sm:py-28 lg:grid-cols-2 lg:items-center lg:gap-20`}>
          <div>
            <p data-reveal className="eyebrow mb-6 !text-fog">{h.customEyebrow}</p>
            <h2 id="custom-titre" className="display text-5xl sm:text-7xl">
              <Lines lines={[h.customTitle]} />
            </h2>
            <p data-reveal className="mt-8 max-w-lg text-lg leading-relaxed text-fog">
              {h.customText}
            </p>
            <ol className="mt-10 border-t border-night-line">
              {h.customSteps.map((r, i) => (
                <li
                  key={r.title}
                  data-reveal="left"
                  style={delay(i * 90)}
                  className="grid grid-cols-[3rem_1fr] items-baseline gap-x-4 gap-y-1 border-b border-night-line py-4 sm:grid-cols-[3rem_auto_1fr]"
                >
                  <span className="mono text-xs font-semibold text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-semibold">{r.title}</span>
                  <span className="col-start-2 text-sm text-fog sm:col-start-3 sm:text-right">{r.note}</span>
                </li>
              ))}
            </ol>
            <blockquote data-reveal className="mt-10 max-w-lg border-l-2 border-accent pl-5 text-lg text-snow/85">
              {h.customQuote}
            </blockquote>
            <Link data-reveal data-magnetic href={`${href(lang, "sur-mesure")}#demande`} className="btn btn-light mt-10">
              {h.customCta} <span className="arrow" aria-hidden="true">→</span>
            </Link>
          </div>
          <figure>
            <div data-reveal="print" className="overflow-hidden rounded-lg">
              <ProductVisual src="/images/products/grille-conduit-air-02.svg" alt="" sizes="(min-width: 1024px) 50vw, 100vw" className="scroll-zoom" />
            </div>
            <figcaption className="mono mt-3 text-[0.7rem] font-semibold text-fog">{h.customFig}</figcaption>
          </figure>
        </div>
      </section>

      {/* ================= CATÉGORIES ================= */}
      <section className={`${wrap} py-20 sm:py-28`} aria-labelledby="categories-titre">
        <div className="flex items-end justify-between gap-4 border-b border-ink pb-6">
          <h2 id="categories-titre" className="display text-5xl sm:text-7xl">
            <Lines lines={[h.categoriesTitle]} />
          </h2>
          <a href="#vehicule" className="mono text-xs font-semibold text-muted hover:text-ink">
            {h.categoriesNote}
          </a>
        </div>
        <ul>
          {h.categories.map((c, i) => {
            const list = products.filter((p) => p.categorie === c.id);
            const target = list.length === 1 ? href(lang, productPath(list[0])) : `${href(lang)}#vehicule`;
            return (
              <li key={c.id} data-reveal style={delay(i * 100)} className="border-b border-line">
                <Link href={target} className="row-print group flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-6 sm:py-8">
                  <span className="display flex items-center text-4xl transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-3 sm:text-6xl lg:text-7xl">
                    {c.title}
                    <span className="ml-4 text-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden="true">
                      →
                    </span>
                  </span>
                  <span className="flex items-center gap-8 text-sm text-muted">
                    <span>{c.note}</span>
                    <span className="mono text-xs font-semibold">{h.items(list.length)}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* ================= CONTACT ================= */}
      <section id="contact" className="border-t border-line" aria-labelledby="contact-titre">
        <div className={`${wrap} grid gap-12 py-20 sm:py-28 lg:grid-cols-2 lg:gap-20`}>
          <div>
            <p data-reveal className="eyebrow mb-6">{h.contactEyebrow}</p>
            <h2 id="contact-titre" className="display text-5xl sm:text-7xl">
              <Lines lines={[h.contactTitle]} />
            </h2>
            <p data-reveal className="mt-8 max-w-md text-lg leading-relaxed text-muted">
              {h.contactText}
            </p>
            <p data-reveal className="mono mt-8 inline-block rounded-lg border border-dashed border-line-strong px-4 py-3 text-sm font-semibold normal-case">
              {site.email}
            </p>
          </div>
          <div data-reveal style={delay(150)}>
            <ContactForm locale={lang as Locale} />
          </div>
        </div>
      </section>
    </>
  );
}

function WhyCard({ children, delayMs }: { children: React.ReactNode; delayMs: number }) {
  return (
    <article
      data-reveal
      style={delay(delayMs)}
      className="flex min-h-64 flex-col justify-between gap-8 rounded-lg border border-line bg-card p-7"
    >
      {children}
    </article>
  );
}

/** Plaque en perspective avec ses cotes, tracée comme dans un logiciel CAO. */
function CadDrawing() {
  return (
    <svg viewBox="0 0 520 280" className="h-auto w-full" aria-hidden="true">
      <g fill="none" stroke="#b4b3ad" strokeDasharray="4 5">
        <line x1="40" y1="50" x2="490" y2="50" />
        <line x1="40" y1="220" x2="490" y2="220" />
        <line x1="120" y1="20" x2="120" y2="260" />
        <line x1="410" y1="20" x2="410" y2="260" />
      </g>
      <g fill="none" stroke="#0f1012" strokeWidth="1.6">
        <path className="trace" pathLength={1} d="M150 50 H440 L380 220 H90 Z" />
        <path className="trace" pathLength={1} style={{ "--t": "350ms" } as React.CSSProperties} d="M172 72 H408 L360 198 H124 Z" />
        <path className="trace" pathLength={1} style={{ "--t": "700ms" } as React.CSSProperties} d="M90 232 V248 M90 240 H380 M380 232 V248" />
        <path className="trace" pathLength={1} style={{ "--t": "850ms" } as React.CSSProperties} d="M452 50 H468 M460 50 V220 M452 220 H468" />
      </g>
      {[
        [150, 50],
        [440, 50],
        [380, 220],
        [90, 220],
      ].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="6" fill="#f3f2ef" stroke="#7c3aed" strokeWidth="2" className="pop" style={{ transformBox: "fill-box", transformOrigin: "center", "--i": 4 } as React.CSSProperties} />
      ))}
      {[
        [205, 92],
        [290, 92],
        [375, 92],
        [170, 178],
        [255, 178],
        [340, 178],
      ].map(([x, y]) => (
        <circle key={`m${x}${y}`} cx={x} cy={y} r="7" fill="none" stroke="#8b5cf6" strokeWidth="1.5" className="trace" pathLength={1} style={{ "--t": "1000ms" } as React.CSSProperties} />
      ))}
      <g fontFamily="var(--font-jetbrains), monospace" fontSize="12" fontWeight="600" fill="#55575d">
        <text x="235" y="262" textAnchor="middle">305 mm</text>
        <text x="476" y="139">152</text>
      </g>
    </svg>
  );
}
