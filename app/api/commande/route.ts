import { NextResponse } from "next/server";
import { esc, isEmail, rows, sendToShop, str } from "@/lib/email";
import { formatPrice } from "@/lib/format";
import { cartSubtotal, describeSelections, priceCart } from "@/lib/pricing";

/** Phase 1 : reçoit la commande et l'envoie par courriel à la boutique. */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  // Champ piège anti-robots : invisible pour les humains.
  if (str(body.website)) return NextResponse.json({ ok: true, id: "MDL-0" });

  const customer = (body.customer ?? {}) as Record<string, unknown>;
  const name = str(customer.name, 120);
  const email = customer.email;
  const delivery = customer.delivery === "pickup" ? "pickup" : "shipping";
  const address = str(customer.address, 500);
  if (!name || !isEmail(email) || (delivery === "shipping" && !address)) {
    return NextResponse.json({ error: "invalid_customer" }, { status: 400 });
  }

  // Les prix sont recalculés à partir du catalogue : on ignore ceux du navigateur.
  const lines = priceCart(body.items);
  if (!lines) return NextResponse.json({ error: "invalid_cart" }, { status: 400 });

  const id = `MDL-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  const subtotal = cartSubtotal(lines);

  const table = `<table cellpadding="8" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px;width:100%">
<tr style="background:#f4f4f5"><th align="left">Produit</th><th align="left">Options</th><th>Qté</th><th align="right">Total</th></tr>
${lines
  .map(
    (l) =>
      `<tr><td>${esc(l.product.nom.fr)}<br><small style="color:#888">${esc(l.product.id)}</small></td><td>${esc(describeSelections(l.product, l.selections, "fr"))}</td><td align="center">${l.qty}</td><td align="right">${formatPrice(l.total, "fr")}</td></tr>`,
  )
  .join("")}
<tr><td colspan="3" align="right"><b>Sous-total (avant taxes et livraison)</b></td><td align="right"><b>${formatPrice(subtotal, "fr")}</b></td></tr>
</table>`;

  const result = await sendToShop({
    subject: `Nouvelle commande ${id} : ${formatPrice(subtotal, "fr")}`,
    replyTo: email,
    html: `<h2 style="font-family:Arial,sans-serif">Commande ${esc(id)}</h2>${table}<h3 style="font-family:Arial,sans-serif">Client</h3>${rows([
      ["Nom", name],
      ["Courriel", email],
      ["Téléphone", str(customer.phone, 40)],
      ["Réception", delivery === "pickup" ? "Ramassage" : "Livraison"],
      ["Adresse", delivery === "shipping" ? address : ""],
      ["Notes", str(customer.notes, 2000)],
      ["Langue", body.locale === "en" ? "Anglais" : "Français"],
    ])}`,
  });

  if (!result.ok) return NextResponse.json({ error: "send_failed" }, { status: 502 });
  return NextResponse.json({ ok: true, id });
}
