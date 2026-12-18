"use client";

import { useState } from "react";
import { getDictionary, type Locale } from "@/lib/i18n";
import { ErrorText, Field, Honeypot, SuccessPanel } from "./FormBits";

export function ContactForm({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const [status, setStatus] = useState<"idle" | "sending" | "error" | "done">("idle");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") return <SuccessPanel title={d.contact.successTitle} text={d.contact.successText} />;

  return (
    <form onSubmit={submit} className="relative space-y-5">
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={d.contact.name} required>
          <input name="name" required autoComplete="name" className="field" />
        </Field>
        <Field label={d.contact.email} required>
          <input name="email" type="email" required autoComplete="email" className="field" />
        </Field>
      </div>
      <Field label={d.contact.subject} optionalLabel={d.common.optional}>
        <input name="subject" className="field" />
      </Field>
      <Field label={d.contact.message} required>
        <textarea name="message" required rows={6} className="field" />
      </Field>
      {status === "error" && <ErrorText>{d.contact.error}</ErrorText>}
      <button type="submit" disabled={status === "sending"} className="btn btn-primary w-full sm:w-auto">
        {status === "sending" ? d.common.sending : d.contact.submit}
      </button>
    </form>
  );
}
