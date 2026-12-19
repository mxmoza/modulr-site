import { useId } from "react";
import { site } from "@/config/site";

/**
 * Logo MODULR, d'après le guide de marque :
 * un chevron violet, une diagonale acier et un bloc violet qui forment un « M » de côté.
 * Le mot-symbole est en Montserrat, espacé, séparé du symbole par un filet vertical.
 */
export function LogoMark({ className = "h-7 w-auto", tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  const id = useId().replace(/:/g, "");
  // tone = couleur du fond sur lequel le logo est posé
  const steel =
    tone === "light"
      ? ["#4b4c55", "#8d8f98", "#5e6069"]
      : ["#9ea0a8", "#e5e7eb", "#b8bac2"];
  return (
    <svg viewBox="0 0 1205 443" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`v${id}`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#7c3aed" />
          <stop offset=".55" stopColor="#9b6cff" />
          <stop offset="1" stopColor="#6d28d9" />
        </linearGradient>
        <linearGradient id={`s${id}`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor={steel[0]} />
          <stop offset=".6" stopColor={steel[1]} />
          <stop offset="1" stopColor={steel[2]} />
        </linearGradient>
      </defs>
      <polygon points="0,443 450,0 630,0 765,145 645,265 525,143 215,443" fill={`url(#v${id})`} />
      <polygon points="515,443 985,0 1205,0 735,443" fill={`url(#s${id})`} />
      <polygon points="980,298 1175,115 1175,443 980,443" fill={`url(#v${id})`} />
    </svg>
  );
}

export function Logo({ className = "", tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark tone={tone} className="h-6 w-auto sm:h-7" />
      <span className={`h-6 w-px sm:h-7 ${tone === "light" ? "bg-line-strong" : "bg-night-line"}`} aria-hidden="true" />
      <span
        className={`font-[family-name:var(--font-montserrat)] text-[1.05rem] font-semibold tracking-[0.16em] sm:text-lg ${tone === "light" ? "text-ink" : "text-snow"}`}
      >
        {site.name}
      </span>
    </span>
  );
}
