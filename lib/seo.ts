import type { Metadata } from "next";
import { site } from "@/config/site";
import { getDictionary, locales, type Locale } from "./i18n";

type PageSeo = {
  locale: Locale;
  /** Chemin sans préfixe de langue, ex. "boutique/support-plaque-aimante". */
  path?: string;
  title?: string;
  description?: string;
  image?: string;
};

export function pageMetadata({ locale, path = "", title, description, image }: PageSeo): Metadata {
  const url = (l: Locale) => `/${l}${path ? `/${path}` : ""}`;
  const desc = description ?? getDictionary(locale).meta.description;
  return {
    ...(title ? { title } : {}),
    description: desc,
    alternates: {
      canonical: url(locale),
      languages: {
        ...Object.fromEntries(locales.map((l) => [l === "fr" ? "fr-CA" : "en-CA", url(l)])),
        "x-default": url("fr"),
      },
    },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: locale === "fr" ? "fr_CA" : "en_CA",
      url: url(locale),
      title: title ? `${title} | ${site.name}` : site.name,
      description: desc,
      ...(image ? { images: [{ url: image }] } : {}),
    },
    twitter: { card: "summary_large_image" },
  };
}
