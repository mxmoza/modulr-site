import Link from "next/link";
import { Logo, LogoMark } from "./Logo";
import { site } from "@/config/site";
import { getDictionary, href, type Locale } from "@/lib/i18n";

/** Année figée au build (Cache Components interdit new Date() non mis en cache). */
async function buildYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const year = await buildYear();
  const home = href(locale);
  const cols = [
    {
      title: d.footer.shop,
      links: [
        { to: `${home}#vehicule`, label: d.nav.parts },
        { to: href(locale, "sur-mesure"), label: d.nav.custom },
        { to: href(locale, "panier"), label: d.nav.cart },
      ],
    },
    {
      title: d.footer.company,
      links: [
        { to: href(locale, "a-propos"), label: d.nav.about },
        { to: href(locale, "faq"), label: d.nav.faq },
        { to: href(locale, "contact"), label: d.nav.contact },
      ],
    },
    {
      title: d.footer.legal,
      links: [
        { to: href(locale, "livraison-retours"), label: d.footer.shipping },
        { to: href(locale, "confidentialite"), label: d.footer.privacy },
        { to: href(locale, "conditions"), label: d.footer.terms },
      ],
    },
  ];

  return (
    <footer className="bg-night text-snow">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 pb-10 pt-16 sm:px-8 lg:grid-cols-[1.3fr_2fr] lg:px-14 lg:pt-24">
        <div className="space-y-5">
          <Logo tone="dark" />
          <p className="max-w-xs text-sm leading-relaxed text-fog">{d.footer.madeIn}</p>
          <ul className="space-y-1.5 text-sm">
            <li>
              <a href={site.email.includes("@") ? `mailto:${site.email}` : undefined} className="hover:text-accent">
                {site.email}
              </a>
            </li>
            <li className="text-fog">
              Instagram{" "}
              {site.instagram.url ? (
                <a href={site.instagram.url} className="text-snow hover:text-accent">{site.instagram.handle}</a>
              ) : (
                <span className="text-snow">{site.instagram.handle}</span>
              )}
            </li>
            <li className="text-fog">
              TikTok{" "}
              {site.tiktok.url ? (
                <a href={site.tiktok.url} className="text-snow hover:text-accent">{site.tiktok.handle}</a>
              ) : (
                <span className="text-snow">{site.tiktok.handle}</span>
              )}
            </li>
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
          {cols.map((col) => (
            <div key={col.title}>
              <h2 className="mono mb-4 text-xs font-semibold text-fog">{col.title}</h2>
              <ul className="space-y-1">
                {col.links.map((l) => (
                  <li key={l.to}>
                    <Link href={l.to} className="inline-block py-1.5 text-sm hover:text-accent">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Mot-symbole géant */}
      <div className="mx-auto flex max-w-[1440px] items-end gap-[3vw] overflow-hidden px-5 sm:px-8 lg:px-14" aria-hidden="true">
        <span data-reveal="print" className="block shrink-0" style={{ "--layers": 12 } as React.CSSProperties}>
          <LogoMark tone="dark" className="h-[7vw] w-auto lg:h-[6.2rem]" />
        </span>
        <span
          data-reveal="letters"
          className="overflow-hidden font-[family-name:var(--font-montserrat)] text-[13vw] font-semibold leading-[0.8] tracking-[0.04em] text-snow/95 lg:text-[11rem]"
        >
          {[...site.name].map((c, i) => (
            <span key={i} className="char" style={{ "--i": i } as React.CSSProperties}>
              {c}
            </span>
          ))}
        </span>
      </div>

      <div className="border-t border-night-line">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-5 sm:px-8 py-6 text-xs text-fog sm:flex-row sm:justify-between sm:px-8 lg:px-14">
          <p>
            © {year} {site.name}. {d.footer.rights}
          </p>
          <p>
            {site.city}, {site.province}
          </p>
        </div>
      </div>
    </footer>
  );
}
