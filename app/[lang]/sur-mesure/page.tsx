import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { CustomForm } from "@/components/forms/CustomForm";
import { CustomGuide } from "@/components/custom/CustomGuide";
import { ProductVisual } from "@/components/ProductVisual";

export async function generateMetadata({ params }: PageProps<"/[lang]/sur-mesure">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = getDictionary(lang);
  return pageMetadata({ locale: lang, path: "sur-mesure", title: d.custom.title, description: d.custom.intro });
}

export default async function CustomPage({ params }: PageProps<"/[lang]/sur-mesure">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang);
  return (
    <>
      <PageHeader title={d.custom.title} intro={d.custom.intro} />
      <CustomGuide locale={lang} />
      <div id="demande" className="scroll-mt-24 mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 py-12 sm:py-16 lg:grid-cols-12 lg:px-14">
        <aside className="lg:col-span-4 lg:order-2">
          <div className="space-y-8 lg:sticky lg:top-24">
            <ol className="space-y-0">
              {d.custom.steps.map((step, i) => (
                <li key={step} className="relative border-l border-line pb-7 pl-8 last:pb-0">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[13px] top-0 flex h-[26px] w-[26px] items-center justify-center rounded-full border border-accent bg-paper text-xs font-bold text-accent-ink"
                  >
                    {i + 1}
                  </span>
                  <p className="pt-0.5 leading-relaxed">{step}</p>
                </li>
              ))}
            </ol>
            <div className="hidden border border-line lg:block">
              <ProductVisual src="/images/products/piece-sur-mesure-01.svg" alt="" sizes="33vw" />
            </div>
          </div>
        </aside>
        <div className="lg:col-span-8">
          <p className="eyebrow mb-4">04</p>
          <h2 className="display-tight mb-10 text-3xl sm:text-4xl">{d.custom.formTitle}</h2>
          <CustomForm locale={lang} />
        </div>
      </div>
    </>
  );
}
