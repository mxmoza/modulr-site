"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";

/**
 * Moteur d'animation du site — un seul composant, une seule boucle.
 *
 * Attributs reconnus dans le HTML :
 *   data-reveal[="clip"|"left"|"lines"|"print"|"letters"]
 *                      → reçoit data-shown en entrant à l'écran (voir globals.css)
 *   data-progress      → reçoit --p (0 → 1 pendant la traversée de l'écran)
 *                        et --e (0 quand le haut entre en bas, 1 quand il atteint le haut)
 *   data-marquee       → bandeau dont la vitesse et le sens suivent le défilement
 *   data-magnetic      → bouton attiré par le pointeur (souris seulement)
 *
 * Sur la racine <html> : --scroll (progression de la page), data-header-hidden.
 * Avec « réduire les animations », pas de défilement lissé ni de mouvement continu.
 */
export function Motion() {

  useEffect(() => {
    const root = document.documentElement;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = matchMedia("(pointer: fine)").matches;

    const lenis = reduce ? null : new Lenis({ lerp: 0.095, anchors: { offset: -88 }, stopInertiaOnNavigate: true });

    // --- Apparition à l'écran ---
    const reveal = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute("data-shown", "");
          reveal.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
    );

    // --- Éléments liés au défilement : on ne calcule que ceux qui sont visibles ---
    const live = new Set<HTMLElement>();
    const watch = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const el = e.target as HTMLElement;
          if (e.isIntersecting) live.add(el);
          else live.delete(el);
        }
      },
      { rootMargin: "25% 0px 25% 0px" },
    );

    const pending = new Set<HTMLElement>();
    const marquees = new Map<HTMLElement, { x: number; track: HTMLElement }>();
    let dirty = true;
    const scan = () => {
      dirty = false;
      document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-shown])").forEach((el) => {
        // Un élément entièrement masqué (clip-path) n'est jamais « visible » pour
        // IntersectionObserver : on mesure ceux-là nous-mêmes dans la boucle.
        if (el.dataset.reveal === "print") pending.add(el);
        else reveal.observe(el);
      });
      document.querySelectorAll<HTMLElement>("[data-progress], [data-marquee]").forEach((el) => watch.observe(el));
      document.querySelectorAll<HTMLElement>("[data-marquee]").forEach((el) => {
        const track = el.firstElementChild as HTMLElement | null;
        if (track && !marquees.has(el)) marquees.set(el, { x: 0, track });
      });
      for (const el of marquees.keys()) if (!el.isConnected) marquees.delete(el);
    };
    const mo = new MutationObserver(() => (dirty = true));
    mo.observe(document.body, { childList: true, subtree: true });

    // Nouvelle page : en-tête visible, et départ tout en haut quand on n'arrive pas sur une ancre
    // (Next aligne la page sous l'en-tête collant, ce qui laisse un petit décalage).
    root.removeAttribute("data-header-hidden");
    if (!location.hash && window.scrollY > 0 && window.scrollY < 160) window.scrollTo(0, 0);

    // --- Boucle ---
    let lastY = window.scrollY;
    let lastT = performance.now();
    let vel = 0; // px/ms, lissée
    let dir = 1;
    let headerHidden = false;
    let raf = 0;

    const tick = (t: number) => {
      lenis?.raf(t);
      if (dirty) scan();

      const dt = Math.min(64, Math.max(1, t - lastT));
      lastT = t;
      const y = window.scrollY;
      const dy = y - lastY;
      lastY = y;
      vel += (dy / dt - vel) * 0.12;
      if (Math.abs(dy) > 1) dir = dy > 0 ? 1 : -1;

      const vh = window.innerHeight;
      for (const el of pending) {
        if (!el.isConnected) {
          pending.delete(el);
          continue;
        }
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.9 && r.bottom > 0) {
          el.setAttribute("data-shown", "");
          pending.delete(el);
        }
      }
      const max = Math.max(1, root.scrollHeight - vh);
      root.style.setProperty("--scroll", (y / max).toFixed(4));

      const hide = !reduce && dir > 0 && y > 480 && Math.abs(vel) > 0.05;
      const show = dir < 0 || y < 480;
      if (hide && !headerHidden) {
        headerHidden = true;
        root.setAttribute("data-header-hidden", "");
      } else if (show && headerHidden) {
        headerHidden = false;
        root.removeAttribute("data-header-hidden");
      }

      for (const el of live) {
        if (!el.hasAttribute("data-progress")) continue;
        const r = el.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
        const e = Math.min(1, Math.max(0, (vh - r.top) / vh));
        el.style.setProperty("--p", p.toFixed(4));
        el.style.setProperty("--e", e.toFixed(4));
      }

      if (!reduce) {
        const v = Math.max(-4, Math.min(4, vel));
        for (const [el, m] of marquees) {
          if (!live.has(el)) continue;
          const half = m.track.scrollWidth / 2;
          if (!half) continue;
          // vitesse de base + élan du défilement ; le sens suit la molette
          m.x -= (0.045 + Math.abs(v) * 0.9) * dt * dir;
          m.x = ((m.x % half) - half) % half;
          const skew = Math.max(-10, Math.min(10, -v * 6));
          m.track.style.transform = `translate3d(${m.x.toFixed(2)}px,0,0) skewX(${skew.toFixed(2)}deg)`;
        }
      }

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    // --- Boutons magnétiques ---
    let mag: HTMLElement | null = null;
    const release = () => {
      if (mag) mag.style.transform = "";
      mag = null;
    };
    const onMove = (ev: PointerEvent) => {
      const el = (ev.target as Element | null)?.closest<HTMLElement>("[data-magnetic]") ?? null;
      if (el !== mag) release();
      if (!el) return;
      mag = el;
      const r = el.getBoundingClientRect();
      const mx = ev.clientX - (r.left + r.width / 2);
      const my = ev.clientY - (r.top + r.height / 2);
      el.style.transform = `translate3d(${(mx * 0.22).toFixed(1)}px, ${(my * 0.3).toFixed(1)}px, 0)`;
    };
    if (finePointer && !reduce) {
      document.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", release);
    }

    return () => {
      cancelAnimationFrame(raf);
      reveal.disconnect();
      watch.disconnect();
      mo.disconnect();
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", release);
      lenis?.destroy();
      root.removeAttribute("data-header-hidden");
    };
  }, []);

  return null;
}
