"use client";

import { useEffect, useRef, useState } from "react";
import { ProductVisual } from "@/components/ProductVisual";

type Step = { title: string; text: string; fig: string; src: string };

/**
 * « Du modèle à la pièce » : la colonne de gauche reste collée pendant que
 * les visuels défilent à droite ; l'étape active s'allume au passage.
 */
export function ProcessScroller({ eyebrow, steps }: { eyebrow: string; steps: Step[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
      <div className="lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col lg:justify-center">
        <p className="eyebrow mb-8">{eyebrow}</p>
        <ol className="space-y-4">
          {steps.map((s, i) => (
            <li key={s.title} className="grid grid-cols-[2.5rem_1fr] items-baseline">
              <span className={`mono text-xs font-semibold transition-colors duration-500 ${active === i ? "text-accent-ink" : "text-accent-ink lg:text-line-strong"}`}>
                0{i + 1}
              </span>
              <div>
                <h3
                  className={`display text-5xl transition-colors duration-500 sm:text-7xl ${active === i ? "text-ink" : "text-ink lg:text-line-strong"}`}
                >
                  {s.title}
                </h3>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-700 ease-[var(--ease-out-expo)] ${active === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[1fr] lg:grid-rows-[0fr] lg:opacity-0"}`}
                >
                  <p className="max-w-md overflow-hidden pt-3 text-lg leading-relaxed text-muted">{s.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-10 hidden h-px max-w-sm bg-line lg:block" aria-hidden="true">
          <div
            className="h-px origin-left bg-ink transition-transform duration-700 ease-[var(--ease-out-expo)]"
            style={{ transform: `scaleX(${(active + 1) / steps.length})` }}
          />
        </div>
      </div>

      <div className="space-y-8 lg:space-y-[18vh] lg:py-[18vh]">
        {steps.map((s, i) => (
          <figure
            key={s.title}
            ref={(el) => {
              refs.current[i] = el;
            }}
            data-step={i}
            data-reveal="print"
            className="relative overflow-hidden rounded-lg bg-night"
          >
            <ProductVisual src={s.src} alt={s.fig} sizes="(min-width: 1024px) 50vw, 100vw" className="scroll-zoom" />
            <figcaption className="mono absolute bottom-4 left-4 rounded-full bg-paper/95 px-3.5 py-2 text-[0.7rem] font-semibold text-ink">
              0{i + 1} / 0{steps.length} — {s.fig}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
