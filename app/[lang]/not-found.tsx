import Link from "next/link";
import { lang } from "next/root-params";
import { getDictionary, hasLocale, href } from "@/lib/i18n";

export default async function NotFound() {
  const value = await lang();
  const locale = hasLocale(value) ? value : "fr";
  const d = getDictionary(locale);
  return (
    <section className="bg-blueprint border-b border-steel">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:py-32 lg:px-8">
        <p className="tabular text-sm font-semibold text-violet">404</p>
        <h1 className="display mt-3 text-4xl sm:text-6xl">{d.notFound.title}</h1>
        <p className="mt-5 max-w-xl text-lg text-ash">{d.notFound.text}</p>
        <Link href={href(locale)} className="btn btn-primary mt-8">
          {d.notFound.back}
        </Link>
      </div>
    </section>
  );
}
