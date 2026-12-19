import "server-only";
import { Resend } from "resend";
import { site } from "@/config/site";

type Attachment = { filename: string; content: Buffer };

type Mail = {
  subject: string;
  html: string;
  replyTo?: string;
  attachments?: Attachment[];
};

/**
 * Envoie un courriel à l'entreprise (ORDER_EMAIL_TO, ou à défaut site.email) via Resend.
 * Sans RESEND_API_KEY (en local), le message est affiché dans la console
 * du serveur pour que le site reste testable.
 */
export async function sendToShop(mail: Mail): Promise<{ ok: boolean; dev?: boolean }> {
  const key = process.env.RESEND_API_KEY;
  // Destinataire : ORDER_EMAIL_TO, sinon le courriel de config/site.ts.
  const to = process.env.ORDER_EMAIL_TO || (site.email.includes("@") ? site.email : undefined);
  const from = process.env.EMAIL_FROM ?? "MODULR <onboarding@resend.dev>";

  if (!key || !to) {
    console.info(
      `\n[email:dev] RESEND_API_KEY ou ORDER_EMAIL_TO manquant : courriel non envoyé.\n` +
        `Sujet : ${mail.subject}\nRépondre à : ${mail.replyTo ?? "-"}\n` +
        `Pièces jointes : ${mail.attachments?.map((a) => `${a.filename} (${Math.round(a.content.length / 1024)} Ko)`).join(", ") || "aucune"}\n` +
        mail.html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim() +
        "\n",
    );
    return { ok: true, dev: true };
  }

  const resend = new Resend(key);
  const { error } = await resend.emails.send({
    from,
    to: to.split(",").map((s) => s.trim()),
    subject: mail.subject,
    html: mail.html,
    replyTo: mail.replyTo,
    attachments: mail.attachments,
  });
  if (error) {
    console.error("[email] Resend:", error);
    return { ok: false };
  }
  return { ok: true };
}

export const esc = (s: unknown) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** Petit tableau HTML clé / valeur pour les courriels. */
export function rows(data: [string, unknown][]): string {
  return `<table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">${data
    .filter(([, v]) => v !== undefined && v !== "")
    .map(
      ([k, v]) =>
        `<tr><td style="color:#666;vertical-align:top;border-bottom:1px solid #eee">${esc(k)}</td><td style="border-bottom:1px solid #eee;white-space:pre-wrap">${esc(v)}</td></tr>`,
    )
    .join("")}</table>`;
}

export const isEmail = (s: unknown): s is string =>
  typeof s === "string" && s.length <= 200 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);

export const str = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");
