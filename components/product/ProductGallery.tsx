"use client";

import { useRef, useState } from "react";
import { ProductVisual } from "../ProductVisual";
import { ModelViewer } from "./ModelViewer";
import { getDictionary, type Locale } from "@/lib/i18n";

export function ProductGallery({
  images,
  name,
  model3d,
  locale,
}: {
  images: string[];
  name: string;
  model3d?: string;
  locale: Locale;
}) {
  const d = getDictionary(locale);
  const [mode, setMode] = useState<"photos" | "3d">("photos");
  const [index, setIndex] = useState(0);
  const track = useRef<HTMLDivElement>(null);

  const go = (i: number) => {
    const next = (i + images.length) % images.length;
    setIndex(next);
    const el = track.current;
    if (el) el.scrollTo({ left: el.clientWidth * next, behavior: "smooth" });
  };

  return (
    <div className="space-y-3">
      {model3d && (
        <div role="tablist" aria-label={name} className="inline-flex border border-steel p-1">
          {(["photos", "3d"] as const).map((m) => (
            <button
              key={m}
              role="tab"
              type="button"
              aria-selected={mode === m}
              onClick={() => setMode(m)}
              className="px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-ash aria-selected:bg-violet-deep aria-selected:text-white"
            >
              {m === "3d" ? d.product.view3d : d.product.viewPhotos}
            </button>
          ))}
        </div>
      )}

      <div className="crop-marks border border-steel bg-carbon">
        {mode === "3d" && model3d ? (
          <div>
            <ModelViewer src={model3d} alt={`${name}, ${d.product.view3d}`} />
            <p className="border-t border-steel px-4 py-2.5 text-xs text-ash">{d.product.viewer3dHint}</p>
          </div>
        ) : (
          <div className="relative">
            <div
              ref={track}
              className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              onScroll={(e) => {
                const el = e.currentTarget;
                const i = Math.round(el.scrollLeft / el.clientWidth);
                if (i !== index) setIndex(i);
              }}
            >
              {images.map((src, i) => (
                <div key={src} className="w-full shrink-0 snap-center">
                  <ProductVisual src={src} alt={`${name}, image ${i + 1}`} priority={i === 0} />
                </div>
              ))}
            </div>
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(index - 1)}
                  className="absolute left-2 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center border border-steel bg-carbon/80 text-titanium hover:border-violet sm:flex"
                  aria-label={d.product.previous}
                >
                  <Chevron dir="left" />
                </button>
                <button
                  type="button"
                  onClick={() => go(index + 1)}
                  className="absolute right-2 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center border border-steel bg-carbon/80 text-titanium hover:border-violet sm:flex"
                  aria-label={d.product.next}
                >
                  <Chevron dir="right" />
                </button>
              </>
            )}
          </div>
        )}
      </div>

      {mode === "photos" && images.length > 1 && (
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-5">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => go(i)}
              aria-label={d.product.showImage(i + 1)}
              aria-current={i === index}
              className="border border-steel bg-carbon opacity-60 transition-opacity hover:opacity-100 aria-[current=true]:border-violet aria-[current=true]:opacity-100"
            >
              <ProductVisual src={src} alt="" sizes="120px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d={dir === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
    </svg>
  );
}
