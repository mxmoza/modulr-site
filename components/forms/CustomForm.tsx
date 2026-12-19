"use client";

import { useRef, useState } from "react";
import { getDictionary, type Locale } from "@/lib/i18n";
import { parseVehicle, useSavedVehicleRaw } from "@/lib/vehicle-store";
import { ErrorText, Field, Honeypot, SuccessPanel } from "./FormBits";

const MAX_FILES = 6;
const MAX_TOTAL = 4 * 1024 * 1024;

/** Réduit une photo à 1600 px max et la convertit en JPEG (~200–400 Ko). */
async function compress(file: File): Promise<File> {
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.82));
    if (!blob) return file;
    return new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" });
  } catch {
    return file;
  }
}

type Photo = { file: File; url: string };

export function CustomForm({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "error" | "done">("idle");
  const [tooBig, setTooBig] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  // Véhicule choisi sur l'accueil : sert à pré-remplir marque / modèle / année.
  const savedRaw = useSavedVehicleRaw();
  const saved = parseVehicle(savedRaw);


  async function onFiles(list: FileList | null) {
    if (!list) return;
    const picked = [...list].filter((f) => f.type.startsWith("image/")).slice(0, MAX_FILES - photos.length);
    const compressed = await Promise.all(picked.map(compress));
    const next = [...photos, ...compressed.map((file) => ({ file, url: URL.createObjectURL(file) }))];
    setTooBig(next.reduce((s, p) => s + p.file.size, 0) > MAX_TOTAL);
    setPhotos(next);
    if (input.current) input.current.value = "";
  }

  function removePhoto(i: number) {
    URL.revokeObjectURL(photos[i].url);
    const next = photos.filter((_, j) => j !== i);
    setTooBig(next.reduce((s, p) => s + p.file.size, 0) > MAX_TOTAL);
    setPhotos(next);
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (tooBig) return;
    const form = new FormData(e.currentTarget);
    form.delete("photos-picker");
    photos.forEach((p) => form.append("photos", p.file));
    form.set("locale", locale);
    setStatus("sending");
    try {
      const res = await fetch("/api/sur-mesure", { method: "POST", body: form });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("done");
      setPhotos([]);
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") return <SuccessPanel title={d.custom.successTitle} text={d.custom.successText} />;

  const opt = d.common.optional;

  return (
    <form onSubmit={submit} className="relative space-y-10">
      <Honeypot />
      <fieldset className="space-y-5">
        <legend className="display-tight mb-5 text-2xl">{d.custom.vehicleLegend}</legend>
        <div key={savedRaw ?? "none"} className="grid gap-5 sm:grid-cols-[1fr_1fr_8rem]">
          <Field label={d.custom.make} required>
            <input name="make" required defaultValue={saved?.marque} className="field" placeholder="Honda" />
          </Field>
          <Field label={d.custom.model} required>
            <input name="model" required defaultValue={saved?.modele} className="field" placeholder="Civic Si" />
          </Field>
          <Field label={d.custom.year} required>
            <input name="year" required defaultValue={saved?.annee} inputMode="numeric" pattern="(19|20)[0-9]{2}" maxLength={4} className="field tabular" placeholder="2019" />
          </Field>
        </div>
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="display-tight mb-5 text-2xl">{d.custom.projectLegend}</legend>
        <Field label={d.custom.idea} hint={d.custom.ideaHint} required>
          <textarea name="idea" required rows={5} className="field" />
        </Field>
        <div>
          <span className="label">
            {d.custom.measurements} ({d.custom.measuresUnit}) <span className="font-normal text-muted">({opt})</span>
          </span>
          <p className="mb-3 text-xs text-muted">{d.custom.measuresIntro}</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            {d.custom.measures.map((m) => (
              <label key={m.id} className="block">
                <span className="mb-1 flex items-baseline gap-1.5 text-xs font-semibold">
                  <span className="mono text-accent-ink">{m.key}</span>
                  <span className="text-muted">{m.label}</span>
                </span>
                <span className="relative block">
                  <input
                    name={`m-${m.id}`}
                    inputMode="decimal"
                    pattern="[0-9]+([.,][0-9]+)?"
                    maxLength={8}
                    className="field tabular pr-11"
                    aria-label={`${m.label} (${d.custom.measuresUnit})`}
                  />
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted" aria-hidden="true">
                    {d.custom.measuresUnit}
                  </span>
                </span>
              </label>
            ))}
          </div>
        </div>
        <Field label={d.custom.measuresOther} hint={d.custom.measuresOtherHint} optionalLabel={opt}>
          <textarea name="measurements" rows={3} className="field" />
        </Field>

        <div>
          <span className="label">
            {d.custom.photos} <span className="font-normal text-muted">({opt})</span>
          </span>
          <label className="flex min-h-28 cursor-pointer flex-col items-center justify-center gap-2 border border-dashed border-line-strong bg-card px-4 py-6 text-center transition-colors hover:border-accent has-[:focus-visible]:border-accent">
            <svg viewBox="0 0 24 24" className="h-7 w-7 text-accent-ink" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M4 7h3l2-2h6l2 2h3v12H4z" strokeLinejoin="round" />
              <circle cx="12" cy="13" r="3.5" />
            </svg>
            <span className="text-sm font-semibold">{d.custom.photos}</span>
            <span className="text-xs text-muted">{d.custom.photosHint}</span>
            <input
              ref={input}
              type="file"
              name="photos-picker"
              accept="image/jpeg,image/png,image/webp,image/heic"
              multiple
              disabled={photos.length >= MAX_FILES}
              onChange={(e) => onFiles(e.target.files)}
              className="sr-only"
            />
          </label>
          {photos.length > 0 && (
            <>
              <p className="mt-3 text-sm text-muted" aria-live="polite">
                {d.custom.photosSelected(photos.length)}
              </p>
              <ul className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
                {photos.map((p, i) => (
                  <li key={p.url} className="relative aspect-square overflow-hidden border border-line">
                    {/* eslint-disable-next-line @next/next/no-img-element -- aperçu local (blob:) */}
                    <img src={p.url} alt="" className="h-full w-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removePhoto(i)}
                      className="absolute right-1 top-1 flex h-8 w-8 items-center justify-center bg-paper text-sm"
                      aria-label={`${d.custom.removePhoto} ${i + 1}`}
                    >
                      ✕
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
          {tooBig && <div className="mt-3"><ErrorText>{d.custom.photosTooBig}</ErrorText></div>}
        </div>

        <Field label={d.custom.budget} optionalLabel={opt} className="sm:max-w-xs">
          <select name="budget" className="field" defaultValue="">
            <option value="">—</option>
            <option>&lt; 50 $</option>
            <option>50–150 $</option>
            <option>150–300 $</option>
            <option>300 $ +</option>
          </select>
        </Field>
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="display-tight mb-5 text-2xl">{d.custom.contactLegend}</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label={d.custom.name} required>
            <input name="name" required autoComplete="name" className="field" />
          </Field>
          <Field label={d.custom.email} required>
            <input name="email" type="email" required autoComplete="email" className="field" />
          </Field>
          <Field label={d.custom.phone} optionalLabel={opt}>
            <input name="phone" type="tel" autoComplete="tel" className="field" />
          </Field>
        </div>
      </fieldset>

      {status === "error" && <ErrorText>{d.custom.error}</ErrorText>}
      <button type="submit" disabled={status === "sending" || tooBig} className="btn btn-primary w-full sm:w-auto">
        {status === "sending" ? d.common.sending : d.custom.submit}
      </button>
    </form>
  );
}
