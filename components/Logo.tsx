import { site } from "@/config/site";

/**
 * Logo MODULR : le « M » en traits obliques (violet + acier) et le mot-symbole.
 * Pour remplacer par ton vrai logo, mets ton SVG dans /public/brand/logo.svg
 * et remplace <LogoMark /> par <img src="/brand/logo.svg" … />.
 */
export function LogoMark({ className = "h-7 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 64" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="lm-violet" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a78bfa" />
          <stop offset="1" stopColor="#6d28d9" />
        </linearGradient>
        <linearGradient id="lm-steel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f4f4f5" />
          <stop offset="1" stopColor="#71717a" />
        </linearGradient>
      </defs>
      <polygon points="0,64 31,0 54,0 23,64" fill="url(#lm-violet)" />
      <polygon points="38,0 61,0 79,37 67,62" fill="url(#lm-steel)" />
      <polygon points="66,64 97,0 120,0 120,64 97,64" fill="url(#lm-violet)" />
      <polygon points="86,64 104,27 104,64" fill="#0a0a0a" opacity="0.35" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-6 w-auto sm:h-7" />
      <span className="h-6 w-px bg-steel-light" aria-hidden="true" />
      <span className="text-[1.05rem] font-bold tracking-[0.18em] text-titanium sm:text-lg">
        {site.name}
      </span>
    </span>
  );
}
