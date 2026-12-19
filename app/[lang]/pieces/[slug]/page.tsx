import { existsSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { site } from "@/config/site";
import { materials } from "@/data/materials";
import { getProduct, products, type Product } from "@/data/products";
import { getDictionary, hasLocale, href, locales, t, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductConfigurator } from "@/components/product/ProductConfigurator";
import { StatusBadge } from "@/components/StatusBadge";
import { Price } from "@/components/Price";

export function generateStaticParams() {
  return locales.flatMap((lang) => products.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/pieces/[slug]">) {
  const { lang, slug } = await params;
  const product = getProduct(slug);
  if (!hasLocale(lang) || !product) return {};
  return pageMetadata({
    locale: lang,
    path: `pieces/${slug}`,
    title: t(product.nom, lang),
    description: t(product.descriptionCourte, lang),
  });
}

/** Le modèle 3D s'affiche seulement si le fichier existe dans /public. */
function has3d(product: Product) {
  return !!product.modele3d && existsSync(join(process.cwd(), "public", product.modele3d));
}

function jsonLd(product: Product, locale: Locale) {
  const availability = {
    disponible: "https://schema.org/InStock",
    "sur-commande": "https://schema.org/MadeToOrder",
    "bientôt": "https://schema.org/PreOrder",
  }[product.statut];
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: t(product.nom, locale),
    description: t(product.descriptionLongue, locale),
    sku: product.id,
    image: product.images.map((i) => new URL(i, site.url).toString()),
    brand: { "@type": "Brand", name: site.name },
    material: product.materiaux.map((m) => materials[m].nom).join(", "),
    ...(product.prix !== null && {
      offers: {
        "@type": "Offer",
        url: new URL(`/${locale}/pieces/${product.slug}`, site.url).toString(),
        priceCurrency: "CAD",
        price: product.prix.toFixed(2),
        availability,
        itemCondition: "https://schema.org/NewCondition",
        seller: { "@type": "Organization", name: site.name },
      },
    }),
  };
}

export default function ProductPage({ params }: PageProps<"/[lang]/pieces/[slug]">) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductContent params={params} />
    </Suspense>
  );
}

function ProductSkeleton() {
  return (
    <div className="mx-auto grid max-w-[1440px] animate-pulse gap-10 px-5 sm:px-8 py-14 lg:grid-cols-12 lg:px-14" aria-hidden="true">
      <div className="aspect-[4/3] rounded-lg border border-line bg-card lg:col-span-7" />
      <div className="space-y-4 lg:col-span-5">
        <div className="h-6 w-28 bg-card" />
        <div className="h-10 w-full bg-card" />
        <div className="h-10 w-2/3 bg-card" />
        <div className="h-40 w-full bg-card" />
      </div>
    </div>
  );
}

async function ProductContent({ params }: { params: PageProps<"/[lang]/pieces/[slug]">["params"] }) {
  const { lang, slug } = await params;
  const product = getProduct(slug);
  if (!hasLocale(lang) || !product) notFound();
  const d = getDictionary(lang);
  const name = t(product.nom, lang);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(product, lang)).replace(/</g, "\\u003c") }}
      />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 pt-6 lg:px-14">
        <nav aria-label={lang === "fr" ? "Fil d'Ariane" : "Breadcrumb"} className="text-sm text-muted">
          <Link href={`${href(lang)}#vehicule`} className="hover:text-ink">
            {d.product.breadcrumb}
          </Link>
          <span className="mx-2 text-line-strong" aria-hidden="true">/</span>
          <span aria-current="page" className="text-ink">{name}</span>
        </nav>
      </div>

      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:px-8 py-8 lg:grid-cols-12 lg:gap-14 lg:px-14 lg:py-12">
        <div className="lg:col-span-7">
          <div className="lg:sticky lg:top-24">
            <ProductGallery
              images={product.images}
              name={name}
              model3d={has3d(product) ? product.modele3d : undefined}
              locale={lang}
            />
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <StatusBadge statut={product.statut} locale={lang} />
            <span className="tabular text-xs text-muted">
              {d.product.reference} {product.id}
            </span>
          </div>
          <h1 className="display-tight text-3xl sm:text-[2.6rem]">{name}</h1>
          <Price product={product} locale={lang} className="mt-4 block text-2xl font-bold" />
          <p className="mt-5 leading-relaxed text-muted">{t(product.descriptionCourte, lang)}</p>

          <div className="mt-8 border-t border-line pt-8">
            <ProductConfigurator productId={product.id} locale={lang} />
          </div>
        </div>
      </div>

      {/* ===== DÉTAILS TECHNIQUES ===== */}
      <div className="border-t border-line bg-card">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 py-14 sm:py-20 lg:grid-cols-12 lg:px-14">
          <div className="space-y-12 lg:col-span-7">
            <section>
              <p className="max-w-2xl text-lg leading-relaxed">{t(product.descriptionLongue, lang)}</p>
            </section>

            <section aria-labelledby="caracteristiques">
              <h2 id="caracteristiques" className="display-tight mb-5 text-2xl">
                {d.product.features}
              </h2>
              <ul className="divide-y divide-line border-y border-line">
                {product.caracteristiques.map((c) => (
                  <li key={c.fr} className="flex gap-4 py-3.5">
                    <span className="mt-2 h-1.5 w-3 shrink-0 bg-accent" aria-hidden="true" />
                    <span>{t(c, lang)}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="compatibilite">
              <h2 id="compatibilite" className="display-tight mb-5 text-2xl">
                {d.product.compatibility}
              </h2>
              {product.vehiculesCompatibles === "universel" ? (
                <p className="text-muted">{d.product.universalFit}</p>
              ) : (
                <>
                  <p className="mb-4 text-muted">{d.product.compatibleWith}</p>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[22rem] border-collapse text-left text-sm">
                      <thead>
                        <tr className="border-b border-line-strong text-muted">
                          <th scope="col" className="py-2.5 pr-4 font-semibold">{lang === "fr" ? "Marque" : "Make"}</th>
                          <th scope="col" className="py-2.5 pr-4 font-semibold">{lang === "fr" ? "Modèle" : "Model"}</th>
                          <th scope="col" className="py-2.5 font-semibold">{lang === "fr" ? "Années" : "Years"}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {product.vehiculesCompatibles.map((v) => (
                          <tr key={`${v.marque}${v.modele}`} className="border-b border-line">
                            <td className="py-3 pr-4">{v.marque}</td>
                            <td className="py-3 pr-4 font-semibold">{v.modele}</td>
                            <td className="tabular py-3">
                              {v.annees[0]}–{v.annees[1]}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </section>
          </div>

          <aside className="space-y-10 lg:col-span-5">
            {product.cotes && (
              <section aria-labelledby="cotes" className="rounded-lg border border-line bg-paper p-6">
                <h2 id="cotes" className="mono mb-4 text-xs font-semibold text-muted">
                  {d.product.specs}
                </h2>
                <dl className="divide-y divide-line">
                  {product.cotes.map((c) => (
                    <div key={c.valeur} className="flex justify-between gap-4 py-2.5">
                      <dt className="text-muted">{t(c.label, lang)}</dt>
                      <dd className="tabular font-semibold">{c.valeur}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            <section aria-labelledby="materiaux">
              <h2 id="materiaux" className="display-tight mb-5 text-2xl">
                {d.product.materials}
              </h2>
              <ul className="space-y-4">
                {product.materiaux.map((id) => {
                  const m = materials[id];
                  return (
                    <li key={id} className="rounded-lg border border-line bg-paper p-5">
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="display-tight text-lg">{m.nom}</h3>
                        <span className="tabular text-xs text-muted">
                          {d.product.tempMax} ≈ {m.tempMax} °C
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{t(m.resume, lang)}</p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {m.forces.map((f) => (
                          <li key={f.fr} className="rounded-full border border-line-strong px-2.5 py-1 text-xs">
                            {t(f, lang)}
                          </li>
                        ))}
                      </ul>
                    </li>
                  );
                })}
              </ul>
            </section>
          </aside>
        </div>
      </div>
    </>
  );
}
