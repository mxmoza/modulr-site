import Link from "next/link";
import { lang } from "next/root-params";
import { getDictionary, hasLocale, href } from "@/lib/i18n";

export default async function NotFound() {
  const value = await lang();
  const locale = hasLocale(value) ? value : "fr";
  const d = getDictionary(locale);
  return (
    <section className="bg-grid border-b border-line">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 py-24 sm:py-32 lg:px-14">
        <p className="tabular text-sm font-semibold text-accent-ink">404</p>
        <h1 className="display mt-3 text-4xl sm:text-6xl">{d.notFound.title}</h1>
        <p className="mt-5 max-w-xl text-lg text-muted">{d.notFound.text}</p>
        <Link href={href(locale)} className="btn btn-primary mt-8">
          {d.notFound.back}
        </Link>
      </div>
    </section>
  );
}
