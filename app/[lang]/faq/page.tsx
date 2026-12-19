import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale, href } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";

export async function generateMetadata({ params }: PageProps<"/[lang]/faq">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = getDictionary(lang);
  return pageMetadata({ locale: lang, path: "faq", title: d.faq.title, description: d.faq.items[0].q });
}

export default async function FaqPage({ params }: PageProps<"/[lang]/faq">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang);
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: d.faq.items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <PageHeader title={d.faq.title} />
      <div className="mx-auto max-w-3xl px-5 py-12 sm:py-16 lg:px-8">
        <div className="divide-y divide-line border-y border-line">
          {d.faq.items.map((item, i) => (
            <details key={item.q} className="group" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-lg font-bold leading-snug [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  aria-hidden="true"
                  className="relative mt-2 h-3 w-3 shrink-0 before:absolute before:top-1/2 before:h-0.5 before:w-3 before:-translate-y-1/2 before:bg-accent after:absolute after:left-1/2 after:h-3 after:w-0.5 after:-translate-x-1/2 after:bg-accent after:transition-transform group-open:after:scale-y-0"
                />
              </summary>
              <p className="max-w-[65ch] pb-6 leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-10 text-muted">
          {d.faq.intro}{" "}
          <Link href={href(lang, "contact")} className="font-semibold text-accent-ink underline-offset-4 hover:underline">
            {d.nav.contact}
          </Link>
        </p>
      </div>
    </>
  );
}
