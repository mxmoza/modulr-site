import type { Locale } from "@/lib/i18n";

/**
 * Plan CAO animé du support de plaque aimanté :
 * la base se trace, les aimants apparaissent, puis le cadre (avec la plaque)
 * se détache en diagonale. Une seule animation, jouée une fois au chargement.
 * Avec « réduire les animations », le dessin s'affiche directement à l'état final.
 */
export function HeroBlueprint({ locale, caption }: { locale: Locale; caption: string }) {
  const L =
    locale === "fr"
      ? { base: "Base fixée au véhicule", frame: "Cadre amovible", magnet: "Aimant N52 × 6" }
      : { base: "Base fixed to the car", frame: "Removable frame", magnet: "N52 magnet × 6" };

  // Base : 420 × 210 (échelle de 305 × 152 mm)
  const bx = 96;
  const by = 176;
  const w = 420;
  const h = 210;
  const magnets = [
    [bx + 34, by + 34],
    [bx + w / 2, by + 34],
    [bx + w - 34, by + 34],
    [bx + 34, by + h - 34],
    [bx + w / 2, by + h - 34],
    [bx + w - 34, by + h - 34],
  ];

  return (
    <figure className="relative">
      <svg
        viewBox="0 0 640 470"
        className="h-auto w-full"
        role="img"
        aria-label={caption}
        fontFamily="var(--font-montserrat), sans-serif"
      >
        <defs>
          <radialGradient id="hb-glow" cx="50%" cy="55%" r="55%">
            <stop offset="0" stopColor="#7c3aed" stopOpacity="0.28" />
            <stop offset="1" stopColor="#7c3aed" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="hb-plate" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#1d1d22" />
            <stop offset="1" stopColor="#141417" />
          </linearGradient>
          <marker id="hb-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 2 L10 5 L0 8 z" fill="#a0a0aa" />
          </marker>
        </defs>

        <rect x="0" y="0" width="640" height="470" fill="url(#hb-glow)" />

        {/* ===== BASE ===== */}
        <g fill="none" stroke="#6b6b74" strokeWidth="1.5">
          <rect className="draw" style={{ "--len": 1300 } as React.CSSProperties} x={bx} y={by} width={w} height={h} rx="10" />
          <rect
            className="draw"
            style={{ "--len": 1200, "--d": "0.2s" } as React.CSSProperties}
            x={bx + 14}
            y={by + 14}
            width={w - 28}
            height={h - 28}
            rx="6"
            strokeDasharray="4 6"
            opacity="0.6"
          />
          {/* trous de fixation (fentes) */}
          {[
            [bx + 104, by + h / 2],
            [bx + w - 104, by + h / 2],
          ].map(([x, y], i) => (
            <rect key={i} className="fade-in" style={{ "--d": "0.8s" } as React.CSSProperties} x={x - 14} y={y - 5} width="28" height="10" rx="5" />
          ))}
        </g>
        {magnets.map(([x, y], i) => (
          <g key={i} className="fade-in" style={{ "--d": `${0.9 + i * 0.07}s` } as React.CSSProperties}>
            <circle cx={x} cy={y} r="11" fill="none" stroke="#8b5cf6" strokeWidth="1.5" />
            <circle cx={x} cy={y} r="5" fill="#8b5cf6" />
          </g>
        ))}

        {/* ===== LIGNES D'ALIGNEMENT (après le détachement) ===== */}
        <g className="fade-in" style={{ "--d": "2.5s" } as React.CSSProperties} stroke="#8b5cf6" strokeWidth="1" strokeDasharray="3 5" opacity="0.7">
          {magnets.map(([x, y], i) => (
            <line key={i} x1={x} y1={y} x2={x + 46} y2={y - 46} />
          ))}
        </g>

        {/* ===== CADRE + PLAQUE (se détache) ===== */}
        <g className="lift" style={{ "--d": "1.9s" } as React.CSSProperties}>
          <rect
            className="draw"
            style={{ "--len": 1300, "--d": "0.5s" } as React.CSSProperties}
            x={bx}
            y={by}
            width={w}
            height={h}
            rx="10"
            fill="none"
            stroke="#e5e7eb"
            strokeWidth="2"
          />
          <g className="fade-in" style={{ "--d": "1.3s" } as React.CSSProperties}>
            <rect x={bx + 22} y={by + 22} width={w - 44} height={h - 44} rx="5" fill="url(#hb-plate)" stroke="#45454d" />
            <text
              x={bx + w / 2}
              y={by + h / 2 + 16}
              textAnchor="middle"
              fontSize="50"
              fontWeight="800"
              letterSpacing="6"
              fill="#e5e7eb"
            >
              MOD 3D
            </text>
            <rect x={bx + w / 2 - 70} y={by + 40} width="140" height="4" fill="#45454d" />
            {magnets.map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="11" fill="none" stroke="#8b5cf6" strokeWidth="1.5" strokeDasharray="2 3" />
            ))}
          </g>
        </g>

        {/* ===== COTES ===== */}
        <g className="fade-in" style={{ "--d": "1.5s" } as React.CSSProperties} stroke="#a0a0aa" strokeWidth="1" fill="#a0a0aa">
          <line x1={bx} y1={by + h + 14} x2={bx} y2={by + h + 46} />
          <line x1={bx + w} y1={by + h + 14} x2={bx + w} y2={by + h + 46} />
          <line x1={bx + 4} y1={by + h + 36} x2={bx + w - 4} y2={by + h + 36} markerStart="url(#hb-arrow)" markerEnd="url(#hb-arrow)" />
          <rect x={bx + w / 2 - 44} y={by + h + 26} width="88" height="20" fill="#0a0a0a" stroke="none" />
          <text x={bx + w / 2} y={by + h + 41} textAnchor="middle" fontSize="13" fontWeight="600" stroke="none">
            305 mm
          </text>

          <line x1={bx - 14} y1={by} x2={bx - 46} y2={by} />
          <line x1={bx - 14} y1={by + h} x2={bx - 46} y2={by + h} />
          <line x1={bx - 36} y1={by + 4} x2={bx - 36} y2={by + h - 4} markerStart="url(#hb-arrow)" markerEnd="url(#hb-arrow)" />
          <rect x={bx - 46} y={by + h / 2 - 34} width="20" height="68" fill="#0a0a0a" stroke="none" />
          <text
            x={bx - 31}
            y={by + h / 2}
            textAnchor="middle"
            fontSize="13"
            fontWeight="600"
            stroke="none"
            transform={`rotate(-90 ${bx - 31} ${by + h / 2})`}
            dominantBaseline="middle"
          >
            152 mm
          </text>
        </g>

        {/* ===== ANNOTATIONS ===== */}
        <g className="fade-in" style={{ "--d": "2.7s" } as React.CSSProperties} fontSize="12.5" fontWeight="600">
          <line x1={bx + w - 34 + 46} y1={by + 34 - 46} x2={590} y2={64} stroke="#8b5cf6" />
          <circle cx={590} cy={64} r="2.5" fill="#8b5cf6" />
          <text x={590} y={50} textAnchor="end" fill="#e5e7eb">
            {L.frame}
          </text>

          <line x1={bx + 34} y1={by + h - 34} x2={40} y2={440} stroke="#8b5cf6" />
          <circle cx={40} cy={440} r="2.5" fill="#8b5cf6" />
          <text x={52} y={452} fill="#e5e7eb">
            {L.base}
          </text>

          <line x1={bx + w / 2} y1={by + 34} x2={bx + w / 2 - 60} y2={120} stroke="#8b5cf6" />
          <text x={bx + w / 2 - 64} y={112} textAnchor="end" fill="#c4b5fd">
            {L.magnet}
          </text>
        </g>
      </svg>
      <figcaption className="sr-only">{caption}</figcaption>
    </figure>
  );
}
