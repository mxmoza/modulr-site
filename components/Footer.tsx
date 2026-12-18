import Link from "next/link";
import { Logo } from "./Logo";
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
  const cols = [
    {
      title: d.footer.shop,
      links: [
        { path: "boutique", label: d.nav.shop },
        { path: "sur-mesure", label: d.nav.custom },
        { path: "panier", label: d.nav.cart },
      ],
    },
    {
      title: d.footer.company,
      links: [
        { path: "a-propos", label: d.nav.about },
        { path: "faq", label: d.nav.faq },
        { path: "contact", label: d.nav.contact },
      ],
    },
    {
      title: d.footer.legal,
      links: [
        { path: "livraison-retours", label: d.footer.shipping },
        { path: "confidentialite", label: d.footer.privacy },
        { path: "conditions", label: d.footer.terms },
      ],
    },
  ];

  return (
    <footer className="border-t border-steel bg-graphite">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 lg:grid-cols-[1.3fr_2fr] lg:px-8">
        <div className="space-y-5">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-ash">{d.footer.madeIn}</p>
          <ul className="space-y-1.5 text-sm">
            <li>
              <a href={site.email.includes("@") ? `mailto:${site.email}` : undefined} className="text-titanium hover:text-violet">
                {site.email}
              </a>
            </li>
            <li className="text-ash">
              Instagram{" "}
              {site.instagram.url ? (
                <a href={site.instagram.url} className="text-titanium hover:text-violet">{site.instagram.handle}</a>
              ) : (
                <span className="text-titanium">{site.instagram.handle}</span>
              )}
            </li>
            <li className="text-ash">
              TikTok{" "}
              {site.tiktok.url ? (
                <a href={site.tiktok.url} className="text-titanium hover:text-violet">{site.tiktok.handle}</a>
              ) : (
                <span className="text-titanium">{site.tiktok.handle}</span>
              )}
            </li>
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
          {cols.map((col) => (
            <div key={col.title}>
              <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-ash">{col.title}</h2>
              <ul className="space-y-1">
                {col.links.map((l) => (
                  <li key={l.path}>
                    <Link href={href(locale, l.path)} className="inline-block py-1.5 text-sm text-titanium hover:text-violet">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-steel/70">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-ash sm:flex-row sm:justify-between lg:px-8">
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
