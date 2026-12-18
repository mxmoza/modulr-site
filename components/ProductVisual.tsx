import Image from "next/image";

/**
 * Affiche une image produit. Les SVG temporaires sont servis tels quels ;
 * tes vraies photos (.jpg, .webp…) passent par l'optimiseur d'images de Next.
 */
export function ProductVisual({
  src,
  alt,
  priority = false,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  className = "",
}: {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      width={1200}
      height={900}
      sizes={sizes}
      priority={priority}
      unoptimized={src.endsWith(".svg")}
      className={`h-auto w-full ${className}`}
    />
  );
}
