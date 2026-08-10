"use client";

import {
  CheckCircle,
  CircleNotch,
  PaperPlaneTilt,
  WarningCircle,
} from "@phosphor-icons/react/dist/ssr";
import { track } from "@vercel/analytics";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { EVENTS } from "@/lib/analytics";
import { Button } from "./Button";

type Status = "idle" | "submitting" | "success" | "error";
type FieldName = "name" | "email" | "message";
type Errors = Partial<Record<FieldName, string>>;

/** Deliberately loose. The authoritative check is the delivery attempt. */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const fieldBase =
  "w-full rounded-lg border bg-bg px-4 py-3 text-fg " +
  "placeholder:text-fg-muted/70 transition-colors duration-200 " +
  "disabled:opacity-60";

const labelClass = "block text-sm font-medium text-fg";
const panelClass = "rounded-xl border border-border bg-surface p-6 sm:p-8";

function fieldClass(hasError: boolean) {
  return `${fieldBase} ${
    hasError
      ? "border-danger hover:border-danger"
      : "border-border-strong hover:border-fg-muted"
  }`;
}

/**
 * Every message names the fix, not just the problem, because an error that
 * only says "invalid" makes the reader guess.
 */
function validate(data: FormData): Errors {
  const errors: Errors = {};
  const name = String(data.get("name") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  const message = String(data.get("message") ?? "").trim();

  if (!name) errors.name = "Add your name so I know who I am replying to.";
  if (!email) {
    errors.email = "Add an email address so I can reply.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Check the email address. It should look like you@company.com";
  }
  if (!message) {
    errors.message = "Add a message, even a one-liner.";
  }

  return errors;
}

/**
 * Contact form (prd.md §6.6).
 *
 * Posts straight to Formspree from the browser, which keeps the route purely
 * static. The form id is public by design: it accepts submissions and exposes
 * nothing. See docs/architecture.md §7.3 for the rate-limited Server Action
 * upgrade path if spam ever becomes a problem.
 *
 * Spam defence here is a honeypot plus Formspree's own filtering. No CAPTCHA:
 * it costs conversion on a page whose entire purpose is conversion.
 *
 * Inputs are uncontrolled — nothing needs to re-render per keystroke, so
 * nothing does. Validation reads the FormData on submit.
 */
export function ContactForm({
  endpoint,
  fallbackEmail,
}: {
  /** `null` when NEXT_PUBLIC_FORMSPREE_ID is unset. */
  endpoint: string | null;
  fallbackEmail: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [wasSubmitted, setWasSubmitted] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const fieldRefs = useRef<
    Record<FieldName, HTMLInputElement | HTMLTextAreaElement | null>
  >({ name: null, email: null, message: null });

  // The form is replaced by the confirmation panel, which would otherwise
  // drop focus to the top of the document. Move it to the confirmation.
  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  /** Re-check a field once it has already been flagged, so the error clears
      as the reader fixes it rather than only on the next submit. */
  function revalidate(field: FieldName) {
    if (!wasSubmitted || !formRef.current) return;
    const next = validate(new FormData(formRef.current));
    setErrors((current) => ({ ...current, [field]: next[field] }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    setWasSubmitted(true);

    // Honeypot: humans never see this field, so anything in it is a bot.
    // Report success rather than an error so the bot does not learn to retry.
    if (data.get("_gotcha")) {
      setStatus("success");
      return;
    }

    const found = validate(data);
    setErrors(found);

    if (Object.keys(found).length > 0) {
      const firstInvalid = (["name", "email", "message"] as const).find(
        (field) => found[field],
      );
      if (firstInvalid) fieldRefs.current[firstInvalid]?.focus();
      return;
    }

    if (!endpoint) {
      setStatus("error");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        // Tracked here rather than via data-track on the submit button: a
        // click is not a lead. Only a delivered message is, and counting
        // clicks would inflate the one number this dashboard exists to
        // answer. Ref: docs/architecture.md §10
        track(EVENTS.contactSubmit);
        form.reset();
        setErrors({});
        setWasSubmitted(false);
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  // Misconfigured deploy: no endpoint means nothing can be delivered, so
  // never render an input the reader can waste a paragraph on.
  if (!endpoint) {
    return (
      <div className={`${panelClass} text-center`}>
        <WarningCircle
          size={40}
          weight="bold"
          aria-hidden="true"
          className="mx-auto text-accent-text"
        />
        <p className="mt-4 text-lg font-medium text-fg">
          The message form is offline
        </p>
        <p className="mt-2 text-fg-muted">
          Email works right now and reaches me just as fast.
        </p>
        <Button href={`mailto:${fallbackEmail}`} className="mt-6">
          <PaperPlaneTilt size={18} weight="bold" aria-hidden="true" />
          Email {fallbackEmail}
        </Button>
      </div>
    );
  }

  if (status === "success") {
    return (
      <div
        ref={successRef}
        role="status"
        tabIndex={-1}
        className={`${panelClass} text-center`}
      >
        <CheckCircle
          size={40}
          weight="bold"
          aria-hidden="true"
          className="mx-auto text-accent-text"
        />
        <p className="mt-4 text-lg font-medium text-fg">Message sent</p>
        <p className="mt-2 text-fg-muted">
          Thanks for reaching out. I&apos;ll get back to you shortly.
        </p>
        <Button
          variant="secondary"
          className="mt-6"
          onClick={() => setStatus("idle")}
        >
          Send another message
        </Button>
      </div>
    );
  }

  const isSubmitting = status === "submitting";

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      /* Validation is handled here so errors render inline next to the field
         and focus lands on the first one. Native bubbles do neither. */
      noValidate
      className={panelClass}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <label htmlFor="contact-name" className={labelClass}>
            Name
          </label>
          <input
            ref={(el) => {
              fieldRefs.current.name = el;
            }}
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            disabled={isSubmitting}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            onBlur={() => revalidate("name")}
            className={fieldClass(Boolean(errors.name))}
          />
          <FieldError id="contact-name-error" message={errors.name} />
        </div>

        <div className="grid gap-2">
          <label htmlFor="contact-email" className={labelClass}>
            Email
          </label>
          <input
            ref={(el) => {
              fieldRefs.current.email = el;
            }}
            id="contact-email"
            name="email"
            type="email"
            inputMode="email"
            required
            autoComplete="email"
            spellCheck={false}
            disabled={isSubmitting}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            onBlur={() => revalidate("email")}
            className={fieldClass(Boolean(errors.email))}
          />
          <FieldError id="contact-email-error" message={errors.email} />
        </div>
      </div>

      <div className="mt-5 grid gap-2">
        <label htmlFor="contact-message" className={labelClass}>
          Message
        </label>
        <textarea
          ref={(el) => {
            fieldRefs.current.message = el;
          }}
          id="contact-message"
          name="message"
          rows={5}
          required
          disabled={isSubmitting}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={
            errors.message
              ? "contact-message-error contact-message-help"
              : "contact-message-help"
          }
          onBlur={() => revalidate("message")}
          className={`${fieldClass(Boolean(errors.message))} resize-y`}
        />
        <FieldError id="contact-message-error" message={errors.message} />
        <p id="contact-message-help" className="text-sm text-fg-muted">
          Role, project, or question. A couple of sentences is plenty.
        </p>
      </div>

      {/* Honeypot. Hidden from sight and from the tab order, but reachable by
          bots that fill every input they find. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-gotcha">Leave this field empty</label>
        <input
          id="contact-gotcha"
          name="_gotcha"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        {/* Stays enabled while the reader is still typing and only locks once
            a request is genuinely in flight, which is also what stops a
            double-send. */}
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <CircleNotch
              size={18}
              weight="bold"
              aria-hidden="true"
              className="animate-spin motion-reduce:animate-none"
            />
          ) : (
            <PaperPlaneTilt size={18} weight="bold" aria-hidden="true" />
          )}
          {isSubmitting ? "Sending…" : "Send message"}
        </Button>
      </div>

      {/* Announced to assistive tech without stealing focus. */}
      <div aria-live="polite" className="empty:hidden">
        {status === "error" ? (
          <p className="mt-5 flex items-start gap-2 rounded-lg border border-danger bg-bg p-4 text-sm text-fg">
            <WarningCircle
              size={18}
              weight="bold"
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-danger"
            />
            <span>
              That didn&apos;t send. Please email me directly at{" "}
              <a
                href={`mailto:${fallbackEmail}`}
                className="font-medium text-accent-text underline underline-offset-4 hover:text-fg"
              >
                {fallbackEmail}
              </a>
              .
            </span>
          </p>
        ) : null}
      </div>
    </form>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;

  return (
    <p id={id} className="flex items-start gap-1.5 text-sm text-danger">
      <WarningCircle
        size={15}
        weight="bold"
        aria-hidden="true"
        className="mt-0.5 shrink-0"
      />
      {message}
    </p>
  );
}
