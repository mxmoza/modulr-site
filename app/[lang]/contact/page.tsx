import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/config/site";
import { getDictionary, hasLocale, href } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "@/components/forms/ContactForm";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = getDictionary(lang);
  return pageMetadata({ locale: lang, path: "contact", title: d.contact.title, description: d.contact.intro });
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang);
  const channels = [
    { label: d.contact.email, value: site.email, url: site.email.includes("@") ? `mailto:${site.email}` : "" },
    { label: "Instagram", value: site.instagram.handle, url: site.instagram.url },
    { label: "TikTok", value: site.tiktok.handle, url: site.tiktok.url },
  ];
  return (
    <>
      <PageHeader title={d.contact.title} intro={d.contact.intro} />
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 py-12 sm:py-16 lg:grid-cols-12 lg:px-14">
        <div className="lg:col-span-7">
          <ContactForm locale={lang} />
        </div>
        <aside className="lg:col-span-4 lg:col-start-9">
          <h2 className="mb-4 text-xl display-tight">{d.contact.elsewhere}</h2>
          <dl className="divide-y divide-line border-y border-line">
            {channels.map((c) => (
              <div key={c.label} className="flex items-center justify-between gap-4 py-4">
                <dt className="text-sm text-muted">{c.label}</dt>
                <dd className="font-semibold">
                  {c.url ? (
                    <a href={c.url} className="hover:text-accent-ink">
                      {c.value}
                    </a>
                  ) : (
                    c.value
                  )}
                </dd>
              </div>
            ))}
            <div className="flex items-center justify-between gap-4 py-4">
              <dt className="text-sm text-muted">{d.contact.based}</dt>
              <dd className="font-semibold">
                {site.city}, {site.province}
              </dd>
            </div>
          </dl>
          <p className="mt-6 text-sm text-muted">
            <Link href={href(lang, "faq")} className="font-semibold text-accent-ink underline-offset-4 hover:underline">
              {d.nav.faq}
            </Link>
          </p>
        </aside>
      </div>
    </>
  );
}
