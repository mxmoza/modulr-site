import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { products } from "@/data/products";
import { locales } from "@/lib/i18n";

const pages = ["", "sur-mesure", "a-propos", "faq", "contact", "livraison-retours", "confidentialite", "conditions"];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...pages, ...products.filter((p) => p.categorie !== "sur-mesure").map((p) => `pieces/${p.slug}`)];
  const url = (l: string, p: string) => new URL(`/${l}${p ? `/${p}` : ""}`, site.url).toString();
  return paths.flatMap((p) =>
    locales.map((l) => ({
      url: url(l, p),
      changeFrequency: p.startsWith("pieces") || p === "" ? ("weekly" as const) : ("monthly" as const),
      priority: p === "" ? 1 : p.startsWith("pieces") ? 0.8 : 0.5,
      alternates: { languages: { "fr-CA": url("fr", p), "en-CA": url("en", p) } },
    })),
  );
}
