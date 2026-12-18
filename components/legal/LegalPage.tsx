import { legalUpdated } from "@/config/site";
import { getDictionary, type Locale } from "@/lib/i18n";
import { PageHeader } from "../PageHeader";

type Doc = { title: string; sections: { h: string; p: string }[] };

export function LegalPage({ doc, locale }: { doc: Doc; locale: Locale }) {
  const d = getDictionary(locale);
  const date = new Intl.DateTimeFormat(locale === "fr" ? "fr-CA" : "en-CA", { dateStyle: "long" }).format(
    new Date(`${legalUpdated}T12:00:00`),
  );
  return (
    <>
      <PageHeader title={doc.title} intro={locale === "fr" ? `${d.legal.updated} : ${date}` : `${d.legal.updated}: ${date}`} />
      <div className="prose-legal mx-auto max-w-3xl space-y-10 px-5 py-12 sm:py-16 lg:px-8">
        {doc.sections.map((s) => (
          <section key={s.h}>
            <h2 className="mb-3 text-xl font-extrabold uppercase tracking-tight text-titanium">{s.h}</h2>
            <p>{s.p}</p>
          </section>
        ))}
      </div>
    </>
  );
}
