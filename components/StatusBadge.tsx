import type { Statut } from "@/data/products";
import { getDictionary, type Locale } from "@/lib/i18n";

export function StatusBadge({ statut, locale }: { statut: Statut; locale: Locale }) {
  const d = getDictionary(locale);
  const tone =
    statut === "disponible"
      ? "border-emerald-400/40 text-emerald-300"
      : statut === "sur-commande"
        ? "border-violet/50 text-violet-300"
        : "border-steel-light text-ash";
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.72rem] font-semibold ${tone}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {d.common.status[statut]}
    </span>
  );
}
