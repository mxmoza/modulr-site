import type { Statut } from "@/data/products";
import { getDictionary, type Locale } from "@/lib/i18n";

export function StatusBadge({ statut, locale }: { statut: Statut; locale: Locale }) {
  const d = getDictionary(locale);
  const tone =
    statut === "disponible"
      ? "border-emerald-600/40 text-emerald-700"
      : statut === "sur-commande"
        ? "border-accent/50 text-accent-ink"
        : "border-line-strong text-muted";
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.72rem] font-semibold ${tone}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {d.common.status[statut]}
    </span>
  );
}
