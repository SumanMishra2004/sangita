"use server";

import { siteConfig } from "@/lib/constants";

export interface ContactFormResult {
  ok: boolean;
  /** Composed mailto link handed back to the client on success. */
  mailto?: string;
  error?: string;
  field?: "name" | "email" | "subject" | "message";
}

/**
 * Server-side validation for the contact form.
 *
 * This site has no mail backend configured. Instead of pretending a message
 * was delivered, the action validates the submission server-side and
 * returns a fully composed mailto link so the visitor's own email client
 * sends the message. To wire a real backend later (e.g. a form provider or
 * SMTP), replace the composition below — the validation contract stays.
 */
export async function submitContact(
  formData: FormData,
): Promise<ContactFormResult> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const subject = String(formData.get("subject") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (name.length < 2) {
    return { ok: false, error: "Please enter your name.", field: "name" };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return {
      ok: false,
      error: "Please enter a valid email address.",
      field: "email",
    };
  }
  if (subject.length < 3) {
    return {
      ok: false,
      error: "Please enter a subject.",
      field: "subject",
    };
  }
  if (message.length < 10) {
    return {
      ok: false,
      error: "Please enter a message (at least 10 characters).",
      field: "message",
    };
  }

  const body = [
    `From: ${name} <${email}>`,
    "",
    message,
    "",
    "— Sent via the contact form at " + siteConfig.url,
  ].join("\n");

  const mailto = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    `[Website] ${subject}`,
  )}&body=${encodeURIComponent(body)}`;

  return { ok: true, mailto };
}
