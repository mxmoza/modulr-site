import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { site } from "@/config/site";
import { hasLocale, locales } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { CartProvider } from "@/components/cart/CartProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return {
    metadataBase: new URL(site.url),
    title: {
      default: `${site.name} | ${lang === "fr" ? "Pièces auto imprimées en 3D" : "3D-printed car parts"}`,
      template: `%s | ${site.name}`,
    },
    ...pageMetadata({ locale: lang }),
  };
}

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html lang={lang === "fr" ? "fr-CA" : "en-CA"} className={montserrat.variable}>
      <body className="flex min-h-dvh flex-col antialiased">
        <CartProvider>
          <Header locale={lang} />
          <main id="contenu" className="flex-1">
            {children}
          </main>
          <Footer locale={lang} />
        </CartProvider>
      </body>
    </html>
  );
}
