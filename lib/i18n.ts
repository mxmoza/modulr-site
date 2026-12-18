import fr from "@/messages/fr";
import en from "@/messages/en";

export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

export type Localized = Record<Locale, string>;
export type Dictionary = typeof fr;

const dictionaries: Record<Locale, Dictionary> = { fr, en };

export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** Choisit la bonne langue dans un champ { fr, en }. */
export function t(value: Localized, locale: Locale): string {
  return value[locale] ?? value.fr;
}

/** Construit un lien interne avec le préfixe de langue. */
export function href(locale: Locale, path = ""): string {
  const clean = path.replace(/^\/+/, "");
  return clean ? `/${locale}/${clean}` : `/${locale}`;
}

export const otherLocale = (locale: Locale): Locale =>
  locale === "fr" ? "en" : "fr";
