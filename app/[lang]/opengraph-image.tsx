import { ImageResponse } from "next/og";
import { site } from "@/config/site";

/** Image de partage (Instagram, Facebook, iMessage…), générée au build. */
export const alt = `${site.name}, pièces automobiles imprimées en 3D`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return [{ lang: "fr" }, { lang: "en" }];
}

export default async function OpengraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const title = lang === "en" ? "3D-printed automotive parts. Engineered to fit." : "Pièces automobiles imprimées en 3D, conçues pour votre véhicule.";
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0a0a0a",
          backgroundImage:
            "linear-gradient(#1f1f24 1px, transparent 1px), linear-gradient(90deg, #1f1f24 1px, transparent 1px), radial-gradient(circle at 80% 40%, rgba(124,58,237,0.35), transparent 55%)",
          backgroundSize: "48px 48px, 48px 48px, 100% 100%",
          color: "#e5e7eb",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <svg width="120" height="64" viewBox="0 0 120 64">
            <polygon points="0,64 31,0 54,0 23,64" fill="#8b5cf6" />
            <polygon points="38,0 61,0 79,37 67,62" fill="#d4d4d8" />
            <polygon points="66,64 97,0 120,0 120,64 97,64" fill="#7c3aed" />
          </svg>
          <div style={{ fontSize: 44, fontWeight: 700, letterSpacing: 10 }}>{site.name}</div>
        </div>
        <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.05, maxWidth: 900, textTransform: "uppercase" }}>{title}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26, color: "#a0a0aa" }}>
          <div style={{ width: 64, height: 3, background: "#8b5cf6" }} />
          {lang === "en" ? "Modeled and printed in Québec" : "Modélisé et imprimé au Québec"}
        </div>
      </div>
    ),
    size,
  );
}
