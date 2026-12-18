import { NextResponse } from "next/server";
import { isEmail, rows, sendToShop, str } from "@/lib/email";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }
  if (str(body.website)) return NextResponse.json({ ok: true });

  const name = str(body.name, 120);
  const message = str(body.message, 5000);
  if (!name || !isEmail(body.email) || !message) {
    return NextResponse.json({ error: "invalid_fields" }, { status: 400 });
  }

  const subject = str(body.subject, 150);
  const result = await sendToShop({
    subject: `Contact : ${subject || "message du site"} (${name})`,
    replyTo: body.email,
    html: rows([
      ["Nom", name],
      ["Courriel", body.email],
      ["Sujet", subject],
      ["Message", message],
    ]),
  });
  if (!result.ok) return NextResponse.json({ error: "send_failed" }, { status: 502 });
  return NextResponse.json({ ok: true });
}
