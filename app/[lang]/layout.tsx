import type { Metadata, Viewport } from "next";
import { Archivo, Instrument_Sans, JetBrains_Mono, Montserrat } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { site } from "@/config/site";
import { hasLocale, locales } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { CartProvider } from "@/components/cart/CartProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { LogoMark } from "@/components/Logo";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });
// Montserrat : réservée au mot-symbole MODULR (guide de marque).
const montserrat = Montserrat({ subsets: ["latin"], weight: ["600"], variable: "--font-montserrat", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-jetbrains", display: "swap" });

const INTRO_SCRIPT = `(function(){var d=document.documentElement;d.classList.add('js');try{if(!sessionStorage.getItem('modulr-intro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){sessionStorage.setItem('modulr-intro','1');d.classList.add('intro');setTimeout(function(){d.classList.add('intro-done')},1300)}}catch(e){}})()`;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return {
    metadataBase: new URL(site.url),
    title: {
      default: `${site.name} | ${lang === "fr" ? "Pièces automobiles imprimées en 3D" : "3D-printed car parts"}`,
      template: `%s | ${site.name}`,
    },
    ...pageMetadata({ locale: lang }),
  };
}

export const viewport: Viewport = {
  themeColor: "#f3f2ef",
  colorScheme: "light",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html lang={lang === "fr" ? "fr-CA" : "en-CA"} className={`${archivo.variable} ${body.variable} ${mono.variable} ${montserrat.variable}`} suppressHydrationWarning>
      <head>
        {/* Active les animations au défilement seulement si JavaScript tourne. */}
        {/* .js active les animations ; .intro joue l'écran d'ouverture une fois par visite. */}
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      </head>
      <body className="flex min-h-dvh flex-col antialiased">
        <div className="intro-screen" aria-hidden="true">
          <div className="intro-stack">
            <LogoMark tone="dark" className="intro-mark h-14 w-auto sm:h-20" />
            <span className="intro-count mono" />
          </div>
        </div>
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
