import { NextResponse } from "next/server";
import { isEmail, rows, sendToShop, str } from "@/lib/email";

const MAX_FILES = 6;
const MAX_TOTAL = 4 * 1024 * 1024; // Vercel limite le corps d'une requête à 4,5 Mo.
const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

/** Demande de soumission avec photos, envoyées en pièces jointes. */
export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "invalid_form" }, { status: 400 });
  }
  if (str(form.get("website"))) return NextResponse.json({ ok: true });

  const name = str(form.get("name"), 120);
  const email = form.get("email");
  const idea = str(form.get("idea"), 5000);
  if (!name || !isEmail(email) || !idea) {
    return NextResponse.json({ error: "invalid_fields" }, { status: 400 });
  }

  const files = form.getAll("photos").filter((f): f is File => f instanceof File && f.size > 0);
  if (files.length > MAX_FILES) return NextResponse.json({ error: "too_many_files" }, { status: 400 });
  let total = 0;
  const attachments = [];
  for (const [i, f] of files.entries()) {
    if (!IMAGE_TYPES.includes(f.type)) return NextResponse.json({ error: "bad_file_type" }, { status: 400 });
    total += f.size;
    if (total > MAX_TOTAL) return NextResponse.json({ error: "files_too_big" }, { status: 413 });
    const ext = f.type === "image/png" ? "png" : f.type === "image/webp" ? "webp" : "jpg";
    attachments.push({ filename: `photo-${i + 1}.${ext}`, content: Buffer.from(await f.arrayBuffer()) });
  }

  const vehicle = [str(form.get("make"), 60), str(form.get("model"), 60), str(form.get("year"), 4)].filter(Boolean).join(" ");
  const result = await sendToShop({
    subject: `Soumission sur mesure : ${vehicle || "véhicule non précisé"} (${name})`,
    replyTo: email,
    attachments,
    html: `<h2 style="font-family:Arial,sans-serif">Demande de pièce sur mesure</h2>${rows([
      ["Véhicule", vehicle],
      ["Pièce", idea],
      ["Largeur (mm)", str(form.get("m-largeur"), 8)],
      ["Hauteur (mm)", str(form.get("m-hauteur"), 8)],
      ["Profondeur (mm)", str(form.get("m-profondeur"), 8)],
      ["Entraxe fixations (mm)", str(form.get("m-entraxe"), 8)],
      ["Diamètre des trous (mm)", str(form.get("m-diametre"), 8)],
      ["Autres mesures", str(form.get("measurements"), 2000)],
      ["Budget", str(form.get("budget"), 60)],
      ["Nom", name],
      ["Courriel", email],
      ["Téléphone", str(form.get("phone"), 40)],
      ["Photos", attachments.length ? `${attachments.length} en pièce jointe` : "aucune"],
      ["Langue", form.get("locale") === "en" ? "Anglais" : "Français"],
    ])}`,
  });

  if (!result.ok) return NextResponse.json({ error: "send_failed" }, { status: 502 });
  return NextResponse.json({ ok: true });
}
