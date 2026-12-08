"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { submitContact, type ContactFormResult } from "@/app/contact/actions";

const fieldClass =
  "w-full border border-border bg-white px-4 py-2.5 text-[0.9rem] text-foreground placeholder:text-muted/60 focus:outline-2 focus:outline-offset-1 focus:outline-navy transition-colors";

export function ContactForm() {
  const [state, setState] = useState<
    | { status: "idle" }
    | { status: "submitting" }
    | { status: "done"; mailto: string }
    | { status: "error"; result: ContactFormResult }
  >({ status: "idle" });

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState({ status: "submitting" });
    const data = new FormData(e.currentTarget);
    const result = await submitContact(data);
    if (result.ok && result.mailto) {
      setState({ status: "done", mailto: result.mailto });
    } else {
      setState({ status: "error", result });
    }
  }

  if (state.status === "done") {
    return (
      <div role="status" className="border border-border bg-surface-blue p-6">
        <p className="font-serif text-[1.1rem] font-bold text-deep-navy">
          Message ready to send
        </p>
        <p className="mt-2 text-[0.88rem] leading-relaxed text-steel">
          Your message has been prepared. This site does not have a mail server,
          so it will open your email client with the message pre-filled.
        </p>
        <div className="mt-5 flex flex-wrap gap-4">
          <a
            href={state.mailto}
            className="cta-primary text-[0.88rem]"
          >
            Open in email client
            <ArrowRight className="size-4" />
          </a>
          <button
            type="button"
            onClick={() => setState({ status: "idle" })}
            className="cta-muted text-[0.88rem]"
          >
            Start over
          </button>
        </div>
      </div>
    );
  }

  const fieldError =
    state.status === "error" ? state.result.field : undefined;

  const Field = ({
    id,
    name,
    label,
    type = "text",
    autoComplete,
    isTextarea,
  }: {
    id: string;
    name: string;
    label: string;
    type?: string;
    autoComplete?: string;
    isTextarea?: boolean;
  }) => {
    const hasError = fieldError === name;
    const errorId = hasError ? `error-${name}` : undefined;
    const errorMsg =
      hasError && state.status === "error" ? state.result.error : undefined;
    return (
      <div>
        <label
          htmlFor={id}
          className="mb-1.5 block text-[0.85rem] font-medium text-foreground"
        >
          {label}{" "}
          <span className="text-bronze" aria-hidden>
            *
          </span>
        </label>
        {isTextarea ? (
          <textarea
            id={id}
            name={name}
            rows={5}
            required
            aria-required="true"
            aria-invalid={hasError || undefined}
            aria-describedby={errorId}
            className={`${fieldClass} resize-y`}
          />
        ) : (
          <input
            id={id}
            name={name}
            type={type}
            autoComplete={autoComplete}
            required
            aria-required="true"
            aria-invalid={hasError || undefined}
            aria-describedby={errorId}
            className={fieldClass}
          />
        )}
        {errorMsg && (
          <p id={errorId} role="alert" className="mt-1 text-[0.78rem] text-red-600">
            {errorMsg}
          </p>
        )}
      </div>
    );
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="space-y-5">
      <Field id="contact-name" name="name" label="Name" autoComplete="name" />
      <Field id="contact-email" name="email" label="Email" type="email" autoComplete="email" />
      <Field id="contact-subject" name="subject" label="Subject" />
      <Field id="contact-message" name="message" label="Message" isTextarea />

      <p className="text-[0.78rem] text-muted">
        * Required. Submitting opens your email client with the message
        pre-filled.
      </p>

      <button
        type="submit"
        disabled={state.status === "submitting"}
        className="cta-primary disabled:opacity-60"
      >
        {state.status === "submitting" ? "Preparing…" : "Send message"}
        <ArrowRight className="size-4" />
      </button>
    </form>
  );
}
