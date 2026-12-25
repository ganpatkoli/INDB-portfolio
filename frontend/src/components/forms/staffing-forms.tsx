import { apiFetch } from "@/lib/api";
import { useState, type FormEvent, type ReactNode } from "react";
import { useLiveErrors } from "./use-live-errors";

type Errors = Record<string, string>;

interface Reply {
  ok?: boolean;
  error?: string;
  fieldErrors?: Errors;
}

/** Posts a staffing form and keeps the pending, error and success state for it. */
function useStaffingForm(url: string, asJson: boolean) {
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [failure, setFailure] = useState("");
  const { live, bind, validate } = useLiveErrors();

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate(event.currentTarget)) return;
    const data = new FormData(event.currentTarget);
    setPending(true);
    setErrors({});
    setFailure("");
    try {
      const response = await apiFetch(url, {
        method: "POST",
        ...(asJson
          ? { headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(data)) }
          : { body: data }),
      });
      const reply = (await response.json().catch(() => null)) as Reply | null;
      if (response.ok && reply?.ok) setDone(true);
      else if (reply?.fieldErrors) setErrors(reply.fieldErrors);
      else setFailure(reply?.error || "Could not send the form. Please try again or WhatsApp us.");
    } catch {
      setFailure("Could not reach the server. Please check your connection and try again.");
    } finally {
      setPending(false);
    }
  }

  const shown: Errors = { ...errors };
  for (const [name, message] of Object.entries(live)) shown[name] = message ?? "";

  return { pending, done, errors: shown, failure, form: { ...bind, onSubmit, noValidate: true } };
}

function Field({ label, name, errors, wide, children }: { label: string; name: string; errors: Errors; wide?: boolean; children: ReactNode }) {
  return (
    <label className={wide ? "st-field is-wide" : "st-field"}>
      <span>{label}</span>
      {children}
      {errors[name] ? (
        <small className="st-error" role="alert">
          {errors[name]}
        </small>
      ) : null}
    </label>
  );
}

/** Hidden from people; bots fill it in and are ignored. */
const Trap = () => <input className="st-trap" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />;

interface FormProps {
  button: string;
  thanks: string;
}

export function RequirementForm({ button, thanks }: FormProps) {
  const { pending, done, errors, failure, form } = useStaffingForm("/api/staffing/requirement", true);
  if (done) return <p className="st-done" role="status">{thanks}</p>;
  return (
    <form className="st-form" {...form}>
      <Field label="Company name *" name="company" errors={errors}>
        <input name="company" required maxLength={120} autoComplete="organization" />
      </Field>
      <Field label="Your name *" name="name" errors={errors}>
        <input name="name" required maxLength={100} autoComplete="name" />
      </Field>
      <Field label="Work email *" name="email" errors={errors}>
        <input type="email" name="email" required maxLength={254} autoComplete="email" />
      </Field>
      <Field label="Phone / WhatsApp *" name="phone" errors={errors}>
        <input type="tel" name="phone" required maxLength={20} autoComplete="tel" inputMode="tel" placeholder="10-digit mobile or +code" />
      </Field>
      <Field label="Hiring model *" name="model" errors={errors}>
        <select name="model" required defaultValue="">
          <option value="" disabled>
            Select a model
          </option>
          <option>IT Outsourcing</option>
          <option>Staff Augmentation</option>
          <option>Dedicated Development Team</option>
          <option>Not sure yet</option>
        </select>
      </Field>
      <Field label="Number of developers *" name="headcount" errors={errors}>
        <input type="number" name="headcount" required min={1} max={500} defaultValue={1} />
      </Field>
      <Field label="Skills / roles needed *" name="roles" errors={errors}>
        <input name="roles" required maxLength={300} placeholder="e.g. React, Node.js, Flutter" />
      </Field>
      <Field label="Duration" name="duration" errors={errors}>
        <input name="duration" maxLength={100} placeholder="e.g. 6 months" />
      </Field>
      <Field label="Requirement details *" name="message" errors={errors} wide>
        <textarea name="message" required minLength={10} maxLength={2000} rows={5} />
      </Field>
      <Trap />
      {failure ? <p className="st-error is-wide" role="alert">{failure}</p> : null}
      <button className="ho-btn ho-btn-primary" type="submit" disabled={pending}>
        {pending ? "Sending..." : button}
      </button>
    </form>
  );
}

export function ApplicationForm({ button, thanks }: FormProps) {
  const { pending, done, errors, failure, form } = useStaffingForm("/api/staffing/apply", false);
  if (done) return <p className="st-done" role="status">{thanks}</p>;
  return (
    <form className="st-form" {...form}>
      <Field label="Full name *" name="name" errors={errors}>
        <input name="name" required maxLength={100} autoComplete="name" />
      </Field>
      <Field label="Email *" name="email" errors={errors}>
        <input type="email" name="email" required maxLength={254} autoComplete="email" />
      </Field>
      <Field label="Phone / WhatsApp *" name="phone" errors={errors}>
        <input type="tel" name="phone" required maxLength={20} autoComplete="tel" inputMode="tel" placeholder="10-digit mobile or +code" />
      </Field>
      <Field label="Current city" name="location" errors={errors}>
        <input name="location" maxLength={120} autoComplete="address-level2" />
      </Field>
      <Field label="Role you want *" name="role" errors={errors}>
        <input name="role" required maxLength={120} placeholder="e.g. React Developer" />
      </Field>
      <Field label="Experience *" name="experience" errors={errors}>
        <select name="experience" required defaultValue="">
          <option value="" disabled>
            Select experience
          </option>
          <option>Fresher</option>
          <option>0-1 years</option>
          <option>1-3 years</option>
          <option>3-5 years</option>
          <option>5+ years</option>
        </select>
      </Field>
      <Field label="Skills *" name="skills" errors={errors} wide>
        <input name="skills" required maxLength={500} placeholder="e.g. JavaScript, React, PostgreSQL" />
      </Field>
      <Field label="Portfolio / LinkedIn / GitHub link" name="portfolio" errors={errors} wide>
        <input type="url" name="portfolio" maxLength={300} placeholder="https://" />
      </Field>
      <Field label="CV (PDF, DOC or DOCX, max 5 MB) *" name="cv" errors={errors} wide>
        <input type="file" name="cv" required accept=".pdf,.doc,.docx" />
      </Field>
      <Field label="Anything else" name="message" errors={errors} wide>
        <textarea name="message" maxLength={2000} rows={4} />
      </Field>
      <p className="st-consent is-wide">By submitting, you agree that we store these details and your CV to contact you about work.</p>
      <Trap />
      {failure ? <p className="st-error is-wide" role="alert">{failure}</p> : null}
      <button className="ho-btn ho-btn-primary" type="submit" disabled={pending}>
        {pending ? "Uploading..." : button}
      </button>
    </form>
  );
}
