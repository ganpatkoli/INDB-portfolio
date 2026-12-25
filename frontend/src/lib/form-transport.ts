import { apiUrl } from "@/lib/api";
import { siteConfig } from "@/lib/site-config";
import type { MailText } from "@/lib/mail-text";

export type FormKind = "contact" | "booking" | "subscribe";

export interface SubmitResult {
  status: "sent" | "not-configured" | "failed" | "rate-limited" | "invalid";
  /** Set when the server rejected the values (for example a time that was just taken). */
  fieldErrors?: Record<string, string>;
  retryAfterSeconds?: number;
}

interface ServerReply {
  ok?: boolean;
  success?: boolean;
  code?: string;
  fieldErrors?: Record<string, string>;
  retryAfterSeconds?: number;
}

const TIMEOUT_MS = 10_000;

/**
 * Sends a validated form to the endpoint in `VITE_FORM_ENDPOINT` as JSON.
 *
 * It works with the optional serverless function in this template (`/api/forms`) and with
 * hosted form services that accept JSON (Formspree, Web3Forms and similar): every field is
 * sent by name, plus `form`, `subject` and, for the booking and launch-list forms, a
 * readable `message`. If the service needs a public key, set `VITE_FORM_ACCESS_KEY`.
 * See docs/FORMS.md.
 */
export async function submitForm(
  form: FormKind,
  fields: Record<string, string>,
  mail: MailText,
): Promise<SubmitResult> {
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT?.trim() || "/api/forms";

  const accessKey = import.meta.env.VITE_FORM_ACCESS_KEY?.trim();
  const payload: Record<string, string> = {
    ...fields,
    // The contact form already has the visitor's own `message` field.
    ...(form === "contact" ? {} : { message: mail.text }),
    form,
    subject: mail.subject,
    ...(accessKey ? { access_key: accessKey, from_name: siteConfig.name } : {}),
  };

  try {
    const response = await fetch(apiUrl(endpoint), {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const reply = (await response.json().catch(() => null)) as ServerReply | null;

    if (response.status === 429) {
      const header = Number(response.headers.get("Retry-After"));
      return {
        status: "rate-limited",
        retryAfterSeconds:
          reply?.retryAfterSeconds ?? (Number.isFinite(header) ? header : 60),
      };
    }
    if (reply?.code === "not-configured") return { status: "not-configured" };
    if (response.status === 422 && reply?.fieldErrors) {
      return { status: "invalid", fieldErrors: reply.fieldErrors };
    }
    const accepted = response.ok && reply?.ok !== false && reply?.success !== false;
    return { status: accepted ? "sent" : "failed" };
  } catch {
    return { status: "failed" };
  }
}
