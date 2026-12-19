import "./globals.css";
import type { Metadata } from "next";
import { Archivo, Instrument_Sans } from "next/font/google";
import Link from "next/link";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "404 | MODULR",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="fr-CA" className={`${archivo.variable} ${body.variable}`}>
      <body className="bg-grid flex min-h-dvh items-center">
        <main className="mx-auto max-w-3xl px-5">
          <p className="text-sm font-semibold text-accent-ink">404</p>
          <h1 className="display mt-3 text-4xl sm:text-6xl">Page introuvable</h1>
          <p className="mt-4 text-lg text-muted" lang="en">Page not found.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/fr" className="btn btn-primary">Retour à l&apos;accueil</Link>
            <Link href="/en" lang="en" className="btn btn-ghost">Back to home</Link>
          </div>
        </main>
      </body>
    </html>
  );
}
