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

  const nav = [
    { path: "boutique", label: d.nav.shop },
    { path: "sur-mesure", label: d.nav.custom },
    { path: "a-propos", label: d.nav.about },
    { path: "faq", label: d.nav.faq },
    { path: "contact", label: d.nav.contact },
  ];

  const target = otherLocale(locale);
  const switchHref = pathname.replace(/^\/(fr|en)(?=\/|$)/, `/${target}`);
  const isActive = (path: string) => pathname.startsWith(href(locale, path));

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
    <header className="sticky top-0 z-40 border-b border-steel/70 bg-carbon/85 backdrop-blur-md">
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-violet-deep focus:px-4 focus:py-2"
      >
        {d.nav.skip}
      </a>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 lg:px-8">
        <Link href={href(locale)} aria-label="MODULR" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {nav.map((item) => (
              <li key={item.path}>
                <Link
                  href={href(locale, item.path)}
                  aria-current={isActive(item.path) ? "page" : undefined}
                  className="relative py-2 text-sm font-semibold text-ash transition-colors hover:text-titanium aria-[current=page]:text-titanium aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-0 aria-[current=page]:after:-bottom-[1px] aria-[current=page]:after:h-0.5 aria-[current=page]:after:bg-violet"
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
            className="flex h-11 items-center px-2.5 text-xs font-bold tracking-[0.2em] text-ash hover:text-titanium"
          >
            <span className="sr-only">{d.nav.switchTo}</span>
            <span aria-hidden="true">{target.toUpperCase()}</span>
          </Link>
          <Link
            href={href(locale, "panier")}
            className="relative flex h-11 items-center gap-2 px-2.5 text-titanium hover:text-white"
            aria-label={`${d.nav.cart}${ready && count ? ` (${count})` : ""}`}
          >
            <CartIcon />
            {ready && count > 0 && (
              <span className="tabular absolute right-0 top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-violet-deep px-1 text-[0.68rem] font-bold text-white">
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
                className={`absolute left-0 h-0.5 w-6 bg-titanium transition-transform duration-200 ${open ? "top-1.5 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 h-0.5 bg-violet transition-all duration-200 ${open ? "top-1.5 w-6 -rotate-45" : "top-3 w-4"}`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id="menu-mobile"
        hidden={!open}
        className="bg-blueprint fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-steel lg:hidden"
      >
        <nav aria-label="Mobile" className="px-5 py-6">
          <ul>
            {nav.map((item) => (
              <li key={item.path} className="border-b border-steel/80">
                <Link
                  href={href(locale, item.path)}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.path) ? "page" : undefined}
                  className="flex items-center justify-between py-5 text-2xl font-extrabold uppercase tracking-tight aria-[current=page]:text-violet"
                >
                  {item.label}
                  <span aria-hidden="true" className="slashes opacity-60" />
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
