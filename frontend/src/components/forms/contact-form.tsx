import { useActionState, useEffect, useRef } from "react";
import { sendMessage } from "@/lib/form-actions";
import { useLiveErrors } from "./use-live-errors";
import { initialContactState, type ContactField } from "@/lib/contact-state";

interface ContactFormProps {
  services: readonly string[];
}

function errorId(field: ContactField) {
  return `contact-${field}-error`;
}

export function ContactForm({ services }: ContactFormProps) {
  const [state, formAction, pending] = useActionState(sendMessage, initialContactState);
  const summaryRef = useRef<HTMLDivElement>(null);
  const { live, bind } = useLiveErrors();
  const errorFor = (field: ContactField) => live[field] ?? state.fieldErrors[field];

  // Move focus to the status message after a submit so keyboard and screen reader users hear the result.
  useEffect(() => {
    if (state.status !== "idle") summaryRef.current?.focus();
  }, [state]);

  const fieldProps = (field: ContactField) => ({
    id: `contact-${field}`,
    name: field,
    "aria-invalid": errorFor(field) ? true : undefined,
    "aria-describedby": errorFor(field) ? errorId(field) : undefined,
  });

  const fieldError = (field: ContactField) =>
    errorFor(field) ? (
      <p className="cs-form-error" id={errorId(field)}>
        {errorFor(field)}
      </p>
    ) : null;

  return (
    <form className="cs-contact-form" action={formAction} aria-busy={pending} noValidate {...bind}>
      <div
        ref={summaryRef}
        tabIndex={-1}
        role={state.status === "error" ? "alert" : "status"}
        className={`cs-form-status${state.status === "idle" ? "" : ` is-${state.status}`}`}
      >
        {state.message}
      </div>
      <ul>
        <li className="grid grid-2">
          <div>
            <label className="visually-hidden" htmlFor="contact-name">
              Name
            </label>
            <input
              {...fieldProps("name")}
              type="text"
              placeholder="Name"
              autoComplete="name"
              required
              maxLength={100}
              defaultValue={state.values.name}
            />
            {fieldError("name")}
          </div>
          <div>
            <label className="visually-hidden" htmlFor="contact-email">
              Email
            </label>
            <input
              {...fieldProps("email")}
              type="email"
              placeholder="Email"
              autoComplete="email"
              required
              maxLength={254}
              defaultValue={state.values.email}
            />
            {fieldError("email")}
          </div>
        </li>
        <li className="grid grid-2">
          <div>
            <label className="visually-hidden" htmlFor="contact-phone">
              Phone (optional)
            </label>
            <input
              {...fieldProps("phone")}
              type="tel"
              placeholder="Phone (optional)"
              autoComplete="tel"
              maxLength={20}
              inputMode="tel"
              defaultValue={state.values.phone}
            />
            {fieldError("phone")}
          </div>
          <div>
            <label className="visually-hidden" htmlFor="contact-company">
              Company (optional)
            </label>
            <input
              {...fieldProps("company")}
              type="text"
              placeholder="Company (optional)"
              autoComplete="organization"
              maxLength={100}
              defaultValue={state.values.company}
            />
            {fieldError("company")}
          </div>
        </li>
        <li className="grid grid-2">
          <div>
            <label className="visually-hidden" htmlFor="contact-service">
              Service
            </label>
            <select
              // React only applies defaultValue to a select on mount, so remount it to restore the choice.
              key={state.values.service}
              {...fieldProps("service")}
              required
              defaultValue={state.values.service}
            >
              <option value="" disabled>
                -- Select Services --
              </option>
              {services.map((service) => (
                <option key={service} value={service}>
                  {service}
                </option>
              ))}
            </select>
            {fieldError("service")}
          </div>
        </li>
        <li>
          <label className="visually-hidden" htmlFor="contact-message">
            Message
          </label>
          <textarea
            {...fieldProps("message")}
            placeholder="Message"
            required
            minLength={10}
            maxLength={2000}
            defaultValue={state.values.message}
          />
          {fieldError("message")}
        </li>
        {/* Honeypot: hidden from people and assistive technology, filled in by bots. */}
        <li className="cs-hp" aria-hidden="true">
          <label htmlFor="contact-website">Leave this field empty</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </li>
        <li>
          <button className="cs-submit-btn" type="submit" disabled={pending}>
            <span>{pending ? "Sending…" : "Send Message"}</span>
          </button>
        </li>
      </ul>
    </form>
  );
}
