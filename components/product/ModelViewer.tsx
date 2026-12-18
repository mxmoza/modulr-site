"use client";

import { useEffect, useState } from "react";

/**
 * Visionneuse 3D (<model-viewer> de Google), chargée seulement quand
 * l'onglet 3D est ouvert pour garder la page légère.
 */
export function ModelViewer({ src, alt, poster }: { src: string; alt: string; poster?: string }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let alive = true;
    import("@google/model-viewer").then(() => alive && setReady(true));
    return () => {
      alive = false;
    };
  }, []);

  return (
    <div className="relative aspect-[4/3] w-full bg-[radial-gradient(circle_at_50%_45%,rgb(124_58_237/0.25),transparent_65%)]">
      {ready ? (
        <model-viewer
          src={src}
          alt={alt}
          poster={poster}
          camera-controls=""
          auto-rotate=""
          auto-rotate-delay="1500"
          rotation-per-second="18deg"
          touch-action="pan-y"
          shadow-intensity="0.8"
          exposure="1.1"
          camera-orbit="25deg 70deg auto"
          interaction-prompt="none"
          style={{ width: "100%", height: "100%", background: "transparent" }}
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="h-8 w-8 animate-spin rounded-full border-2 border-steel border-t-violet" aria-hidden="true" />
        </div>
      )}
    </div>
  );
}
