import { notFound } from "next/navigation";
import { materials } from "@/data/materials";
import { getDictionary, hasLocale, t } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { ProductVisual } from "@/components/ProductVisual";

export async function generateMetadata({ params }: PageProps<"/[lang]/a-propos">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = getDictionary(lang);
  return pageMetadata({ locale: lang, path: "a-propos", title: d.about.title, description: d.about.intro });
}

export default async function AboutPage({ params }: PageProps<"/[lang]/a-propos">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang);
  const maxTemp = Math.max(...Object.values(materials).map((m) => m.tempMax));

  return (
    <>
      <PageHeader title={d.about.title} intro={d.about.intro} />

      <section className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:px-8 py-14 sm:py-20 lg:grid-cols-12 lg:px-14" aria-labelledby="histoire">
        <h2 id="histoire" className="display text-3xl lg:col-span-4">
          {d.about.storyTitle}
        </h2>
        <div className="space-y-5 text-lg leading-relaxed lg:col-span-7 lg:col-start-6">
          {d.about.story.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-card" aria-labelledby="imprimantes">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 sm:px-8 py-14 sm:py-20 lg:grid-cols-2 lg:px-14">
          <div className="border border-line">
            <ProductVisual src="/images/atelier/imprimantes.svg" alt={d.about.printersTitle} />
          </div>
          <div>
            <h2 id="imprimantes" className="display text-3xl">
              {d.about.printersTitle}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">{d.about.printers}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 py-14 sm:py-20 lg:px-14" aria-labelledby="materiaux">
        <h2 id="materiaux" className="display text-3xl">
          {d.about.materialsTitle}
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-muted">{d.about.materialsText}</p>
        <div className="mt-10 divide-y divide-line border-y border-line">
          {Object.values(materials).map((m) => (
            <div key={m.id} className="grid gap-4 py-6 md:grid-cols-12 md:items-center">
              <h3 className="text-2xl font-bold md:col-span-2">{m.nom}</h3>
              <p className="leading-relaxed text-muted md:col-span-6">{t(m.resume, lang)}</p>
              {/* Jauge de tenue en température, à l'échelle du matériau le plus résistant */}
              <div className="md:col-span-4">
                <div className="flex justify-between text-xs text-muted">
                  <span>{lang === "fr" ? "Tenue en température" : "Heat resistance"}</span>
                  <span className="tabular font-semibold text-ink">≈ {m.tempMax} °C</span>
                </div>
                <div className="mt-2 h-1.5 bg-line" role="presentation">
                  <div className="h-full bg-accent" style={{ width: `${(m.tempMax / maxTemp) * 100}%` }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-grid border-t border-line" aria-labelledby="processus">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 py-14 sm:py-20 lg:px-14">
          <h2 id="processus" className="display text-3xl">
            {d.about.processTitle}
          </h2>
          <ol className="mt-12 grid gap-0 md:grid-cols-4">
            {d.about.process.map((step, i) => (
              <li key={step.title} className="relative border-l border-line pb-10 pl-8 md:border-l-0 md:border-t md:pb-0 md:pl-0 md:pr-8 md:pt-8">
                <span
                  aria-hidden="true"
                  className="absolute -left-[13px] top-0 flex h-[26px] w-[26px] items-center justify-center rounded-full border border-accent bg-paper text-xs font-bold text-accent-ink md:-top-[13px] md:left-0"
                >
                  {i + 1}
                </span>
                <h3 className="text-lg font-bold">{step.title}</h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
