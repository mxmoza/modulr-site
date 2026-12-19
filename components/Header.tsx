"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { useCart } from "./cart/CartProvider";
import { getDictionary, href, otherLocale, type Locale } from "@/lib/i18n";

export function Header({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const pathname = usePathname() ?? `/${locale}`;
  const { count, ready } = useCart();
  const [open, setOpen] = useState(false);

  // Les ancres (#…) mènent aux sections de la page d'accueil.
  const nav = [
    { path: "#vehicule", label: d.nav.parts },
    { path: "#processus", label: d.nav.process },
    { path: "sur-mesure", label: d.nav.custom },
    { path: "a-propos", label: d.nav.about },
    { path: "faq", label: d.nav.faq },
    { path: "#contact", label: d.nav.contact },
  ];
  const link = (path: string) => (path.startsWith("#") ? `${href(locale)}${path}` : href(locale, path));

  const target = otherLocale(locale);
  const switchHref = pathname.replace(/^\/(fr|en)(?=\/|$)/, `/${target}`);
  const isActive = (path: string) => !path.startsWith("#") && pathname.startsWith(href(locale, path));

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="site-header sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur-md">
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-accent-strong focus:text-white focus:px-4 focus:py-2"
      >
        {d.nav.skip}
      </a>
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:h-20 lg:px-14">
        <Link href={href(locale)} aria-label="MODULR" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {nav.map((item) => (
              <li key={item.path}>
                <Link
                  href={link(item.path)}
                  aria-current={isActive(item.path) ? "page" : undefined}
                  className="relative py-2 text-[0.95rem] font-medium text-ink/75 transition-colors hover:text-ink aria-[current=page]:text-ink aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-0 aria-[current=page]:after:-bottom-[1px] aria-[current=page]:after:h-0.5 aria-[current=page]:after:bg-accent"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <Link
            href={switchHref}
            hrefLang={target}
            lang={target}
            className="flex h-11 items-center px-2.5 text-xs font-bold tracking-[0.2em] text-muted hover:text-ink"
          >
            <span className="sr-only">{d.nav.switchTo}</span>
            <span aria-hidden="true">{target.toUpperCase()}</span>
          </Link>
          <Link
            href={href(locale, "panier")}
            className="relative flex h-11 items-center gap-2 px-2.5 text-ink hover:text-accent-ink"
            aria-label={`${d.nav.cart}${ready && count ? ` (${count})` : ""}`}
          >
            <CartIcon />
            {ready && count > 0 && (
              <span className="tabular absolute right-0 top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-accent-strong px-1 text-[0.68rem] font-bold text-white">
                {count}
              </span>
            )}
          </Link>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="sr-only">{open ? d.nav.close : d.nav.menu}</span>
            <span aria-hidden="true" className="relative block h-3 w-6">
              <span
                className={`absolute left-0 h-0.5 w-6 bg-ink transition-transform duration-200 ${open ? "top-1.5 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 h-0.5 bg-accent transition-all duration-200 ${open ? "top-1.5 w-6 -rotate-45" : "top-3 w-4"}`}
              />
            </span>
          </button>
        </div>
      </div>
      {/* Barre de progression du défilement */}
      <div className="scroll-progress absolute inset-x-0 -bottom-px h-0.5 bg-accent" aria-hidden="true" />

      <div
        id="menu-mobile"
        hidden={!open}
        className="fixed inset-x-0 top-16 bottom-0 z-40 bg-paper overflow-y-auto border-t border-line lg:hidden"
      >
        <nav aria-label="Mobile" className="px-5 py-6">
          <ul>
            {nav.map((item) => (
              <li key={item.path} className="border-b border-line">
                <Link
                  href={link(item.path)}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.path) ? "page" : undefined}
                  className="display flex items-center justify-between py-5 text-3xl aria-[current=page]:text-accent-ink"
                >
                  {item.label}
                  <span aria-hidden="true" className="text-accent">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

function CartIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M3 4h2.2l2.3 11.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L21 8H6.1" strokeLinejoin="round" />
      <circle cx="9.5" cy="20" r="1.3" />
      <circle cx="17.5" cy="20" r="1.3" />
    </svg>
  );
}
