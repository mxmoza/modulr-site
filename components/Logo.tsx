import { site } from "@/config/site";

/**
 * Logo MODULR : un « M » italique en quatre traits, d'après le guide de marque.
 * Les deux jambes sont violettes, le V central en acier.
 * Pour utiliser ton vrai fichier : mets-le dans /public/brand/logo.svg
 * et remplace <LogoMark /> par <img src="/brand/logo.svg" … />.
 */
export function LogoMark({ className = "h-7 w-auto", tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  // tone = couleur du fond sur lequel le logo est posé
  const v1 = tone === "light" ? "#2E2E33" : "#C9C9CF";
  const v2 = tone === "light" ? "#45454D" : "#8E8E96";
  return (
    <svg viewBox="0 0 127.2 64" className={className} aria-hidden="true" focusable="false">
      <polygon points="19.2,0 47.1,0 65.2,64 42.8,64" fill={v1} />
      <polygon points="99.3,0 127.2,0 65.2,64 42.8,64" fill={v2} />
      <polygon points="19.2,0 37.2,0 18,64 0,64" fill="#8B5CF6" />
      <polygon points="109.2,0 127.2,0 108,64 90,64" fill="#8B5CF6" />
    </svg>
  );
}

export function Logo({ className = "", tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark tone={tone} className="h-6 w-auto sm:h-7" />
      <span
        className={`font-[family-name:var(--font-archivo)] text-[1.1rem] font-bold tracking-[0.14em] [font-stretch:125%] sm:text-xl ${tone === "light" ? "text-ink" : "text-snow"}`}
      >
        {site.name}
      </span>
    </span>
  );
}
