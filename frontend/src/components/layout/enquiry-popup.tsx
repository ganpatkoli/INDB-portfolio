import { useActionState, useEffect, useRef } from "react";
import { rich, useSiteContent } from "@/lib/site-content";
import { sendMessage } from "@/lib/form-actions";
import { useLiveErrors } from "@/components/forms/use-live-errors";
import { initialContactState, type ContactField } from "@/lib/contact-state";

/**
 * Enquiry form shown once on every page load. Moving between pages does not reopen it,
 * because the root layout stays mounted. It sends through the same action as the contact page.
 */
export function EnquiryPopup() {
  const { popup } = useSiteContent();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [state, formAction, pending] = useActionState(sendMessage, initialContactState);

  useEffect(() => {
    if (!popup.enabled) return;
    // The delay gives the page loader time to finish before the popup appears.
    const timer = window.setTimeout(() => dialogRef.current?.showModal(), popup.delayMs);
    return () => window.clearTimeout(timer);
  }, [popup.enabled, popup.delayMs]);

  const close = () => dialogRef.current?.close();
  const { live, bind } = useLiveErrors();
  const errorFor = (field: ContactField) => live[field] ?? state.fieldErrors[field];

  const fieldProps = (field: ContactField) => ({
    id: `enq-${field}`,
    name: field,
    defaultValue: state.values[field],
    "aria-invalid": errorFor(field) ? true : undefined,
    "aria-describedby": errorFor(field) ? `enq-${field}-error` : undefined,
  });

  const fieldError = (field: ContactField) =>
    errorFor(field) ? (
      <small className="enq-error" id={`enq-${field}-error`}>
        {errorFor(field)}
      </small>
    ) : null;

  return (
    <dialog ref={dialogRef} className="enq" aria-labelledby="enq-title" data-lenis-prevent>
      <div className="enq-box">
        <button type="button" className="enq-close" onClick={close} aria-label="Close">
          ×
        </button>
        <h2 id="enq-title">
          {rich(popup.heading)}
        </h2>
        {state.status === "success" ? (
          <p className="enq-done" role="status">
            {state.message}
          </p>
        ) : (
          <form action={formAction} aria-busy={pending} noValidate {...bind}>
            {state.status === "error" ? (
              <p className="enq-alert" role="alert">
                {state.message}
              </p>
            ) : null}
            <label htmlFor="enq-name">{popup.nameLabel}</label>
            <input {...fieldProps("name")} type="text" autoComplete="name" required minLength={2} maxLength={100} />
            {fieldError("name")}

            <label htmlFor="enq-email">{popup.emailLabel}</label>
            <input {...fieldProps("email")} type="email" autoComplete="email" required maxLength={254} />
            {fieldError("email")}

            <label htmlFor="enq-phone">{popup.phoneLabel}</label>
            <input
              {...fieldProps("phone")}
              type="tel"
              autoComplete="tel"
              required
              maxLength={20}
              inputMode="tel"
            />
            {fieldError("phone")}

            <label htmlFor="enq-message">{popup.messageLabel}</label>
            <textarea {...fieldProps("message")} rows={3} required minLength={10} maxLength={2000} />
            {fieldError("message")}

            {/* The contact action needs a service; the popup does not ask for one. */}
            <input type="hidden" name="service" value="Other" />
            {/* Honeypot: hidden from people, filled in by bots. */}
            <input className="enq-hp" name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />

            <button type="submit" className="enq-send" disabled={pending}>
              {pending ? "Sending…" : popup.button}
            </button>
          </form>
        )}
      </div>
    </dialog>
  );
}
