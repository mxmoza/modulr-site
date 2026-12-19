"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Anime à l'entrée dans l'écran tout élément qui porte data-reveal.
 *   data-reveal         → monte en fondu
 *   data-reveal="clip"  → l'image s'ouvre depuis le centre
 *   data-reveal="left"  → glisse depuis la gauche
 *   data-reveal="lines" → chaque <span class="line-mask"><span> monte à son tour
 * Le délai se règle avec style={{ "--delay": "120ms" }}.
 * Un seul observateur pour toute la page ; il suit aussi les éléments ajoutés après coup.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.setAttribute("data-shown", "");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
    );
    const scan = (root: ParentNode) =>
      root.querySelectorAll("[data-reveal]:not([data-shown])").forEach((el) => io.observe(el));
    scan(document);

    const mo = new MutationObserver((records) => {
      for (const r of records) r.addedNodes.forEach((n) => n instanceof Element && scan(n.parentElement ?? n));
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}
