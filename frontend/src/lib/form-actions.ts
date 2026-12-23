import { bookingContent } from "@/data/booking";
import { comingSoon } from "@/data/coming-soon";
import { callTypeById, formatMoment, getSlots, zonedTimeToUtc } from "@/lib/booking";
import {
  emptyBookingValues,
  type BookingField,
  type BookingState,
} from "@/lib/booking-state";
import { emptyValues, type ContactField, type ContactState } from "@/lib/contact-state";
import { submitForm, type FormKind, type SubmitResult } from "@/lib/form-transport";
import { buildBookingMail, buildContactMail, buildSubscribeMail } from "@/lib/mail-text";
import type { SubscribeState } from "@/lib/subscribe-state";

/**
 * The three form actions used with React 19 `useActionState`. Each one checks the spam trap,
 * validates in the browser, then sends the result through `submitForm`.
 * Zod is loaded on the first submit only, so it never adds to the first page load.
 */

const CONTACT_FIELDS = Object.keys(emptyValues) as ContactField[];
const BOOKING_FIELDS = Object.keys(emptyBookingValues) as BookingField[];

/** Browser-side throttle: 5 sends per form in 10 minutes. Only attempts that pass validation
 * count, so fixing typos never locks anyone out. It only stops accidental floods; real abuse
 * protection is the form service or the serverless function. */
const THROTTLE_LIMIT = 5;
const THROTTLE_WINDOW_MS = 10 * 60 * 1000;
const recentSubmits = new Map<FormKind, number[]>();

/** Returns the minutes to wait, or 0 when the visitor may submit. Counts this attempt. */
function throttleMinutes(form: FormKind): number {
  const now = Date.now();
  const recent = (recentSubmits.get(form) ?? []).filter(
    (at) => now - at < THROTTLE_WINDOW_MS,
  );
  if (recent.length >= THROTTLE_LIMIT) {
    recentSubmits.set(form, recent);
    const oldest = recent[0] ?? now;
    return Math.max(1, Math.ceil((oldest + THROTTLE_WINDOW_MS - now) / 60_000));
  }
  recentSubmits.set(form, [...recent, now]);
  return 0;
}

function readText(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

function readValues<F extends string>(
  formData: FormData,
  fields: readonly F[],
): Record<F, string> {
  const values = {} as Record<F, string>;
  for (const field of fields) values[field] = readText(formData, field);
  return values;
}

/** First message per field from Zod issues or a server reply. */
function firstErrors<F extends string>(
  issues: ReadonlyArray<{ path: ReadonlyArray<PropertyKey>; message: string }>,
  fields: readonly F[],
): Partial<Record<F, string>> {
  const errors: Partial<Record<F, string>> = {};
  for (const issue of issues) {
    const field = issue.path[0];
    if (typeof field === "string" && (fields as readonly string[]).includes(field)) {
      const key = field as F;
      errors[key] ??= issue.message;
    }
  }
  return errors;
}

function serverFieldErrors<F extends string>(
  result: SubmitResult,
  fields: readonly F[],
): Partial<Record<F, string>> {
  const errors: Partial<Record<F, string>> = {};
  for (const [field, message] of Object.entries(result.fieldErrors ?? {})) {
    if ((fields as readonly string[]).includes(field)) errors[field as F] = message;
  }
  return errors;
}

function waitMessage(result: SubmitResult): string {
  const minutes = Math.max(1, Math.ceil((result.retryAfterSeconds ?? 60) / 60));
  return `Too many attempts. Please try again in ${minutes} minute(s).`;
}

export async function sendMessage(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const values = readValues(formData, CONTACT_FIELDS);

  // Honeypot: bots fill every field. Pretend it worked so they do not retry.
  if (readText(formData, "website") !== "") {
    return {
      status: "success",
      message: "Thank you! Your message has been sent.",
      fieldErrors: {},
      values: emptyValues,
    };
  }

  const { contactSchema } = await import("@/lib/schemas");
  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please fix the highlighted fields and try again.",
      fieldErrors: firstErrors(parsed.error.issues, CONTACT_FIELDS),
      values,
    };
  }

  const wait = throttleMinutes("contact");
  if (wait > 0) {
    return {
      status: "error",
      message: `Too many messages. Please try again in ${wait} minute(s).`,
      fieldErrors: {},
      values,
    };
  }

  const result = await submitForm("contact", parsed.data, buildContactMail(parsed.data));

  if (result.status === "sent") {
    return {
      status: "success",
      message: "Thank you! Your message has been sent. We will reply soon.",
      fieldErrors: {},
      values: emptyValues,
    };
  }
  if (result.status === "invalid") {
    return {
      status: "error",
      message: "Please fix the highlighted fields and try again.",
      fieldErrors: serverFieldErrors(result, CONTACT_FIELDS),
      values,
    };
  }
  return {
    status: "error",
    message:
      result.status === "rate-limited"
        ? waitMessage(result)
        : result.status === "not-configured"
          ? "The contact form is not connected to an email service yet. Please email us directly."
          : "Your message could not be sent. Please try again later or email us directly.",
    fieldErrors: {},
    values,
  };
}

export async function bookCall(
  _previous: BookingState,
  formData: FormData,
): Promise<BookingState> {
  const values = readValues(formData, BOOKING_FIELDS);
  const fail = (
    message: string,
    fieldErrors: BookingState["fieldErrors"] = {},
  ): BookingState => ({
    status: "error",
    message,
    fieldErrors,
    values,
    confirmation: null,
  });

  // Honeypot: bots fill every field. Say nothing useful and send nothing.
  if (readText(formData, "website") !== "") {
    return fail("Your booking could not be completed. Please try again.");
  }

  const { bookingSchema } = await import("@/lib/schemas");
  const parsed = bookingSchema.safeParse(values);
  if (!parsed.success) {
    return fail(
      "Please fix the highlighted fields and try again.",
      firstErrors(parsed.error.issues, BOOKING_FIELDS),
    );
  }

  const data = parsed.data;
  const callType = callTypeById(bookingContent.callTypes, data.callType);
  const start = zonedTimeToUtc(data.date, data.time, bookingContent.timezone);
  const stillOpen = getSlots(bookingContent, data.date, new Date()).includes(data.time);
  if (!callType || !start || !stillOpen) {
    return fail("That time is no longer available. Please choose another one.", {
      time: "That time is no longer available.",
    });
  }

  const wait = throttleMinutes("booking");
  if (wait > 0) return fail(`Too many attempts. Please try again in ${wait} minute(s).`);

  const end = new Date(start.getTime() + callType.minutes * 60 * 1000);
  const mail = buildBookingMail({
    input: data,
    callLabel: callType.label,
    minutes: callType.minutes,
    hostTime: formatMoment(start, bookingContent.timezone),
    visitorTime: formatMoment(start, data.timezone),
    startIso: start.toISOString(),
  });
  const result = await submitForm("booking", data, mail);

  if (result.status === "sent") {
    return {
      status: "success",
      message: "Your call is booked. We will email you a confirmation.",
      fieldErrors: {},
      values: emptyBookingValues,
      confirmation: {
        startIso: start.toISOString(),
        endIso: end.toISOString(),
        callLabel: callType.label,
        minutes: callType.minutes,
      },
    };
  }
  if (result.status === "invalid") {
    return fail(
      "That time is no longer available. Please choose another one.",
      serverFieldErrors(result, BOOKING_FIELDS),
    );
  }
  return fail(
    result.status === "rate-limited"
      ? waitMessage(result)
      : result.status === "not-configured"
        ? "Booking is not connected to an email service yet. Please email us directly."
        : "Your booking could not be sent. Please try again later or email us directly.",
  );
}

export async function subscribe(
  _previous: SubscribeState,
  formData: FormData,
): Promise<SubscribeState> {
  const email = readText(formData, "email");

  // Honeypot: bots fill every field. Pretend it worked so they do not retry.
  if (readText(formData, "website") !== "") {
    return {
      status: "success",
      message: comingSoon.notify.success,
      emailError: "",
      email: "",
    };
  }

  const { subscribeSchema } = await import("@/lib/schemas");
  const parsed = subscribeSchema.safeParse({ email });
  if (!parsed.success) {
    const emailError =
      parsed.error.issues[0]?.message ?? "Please enter a valid email address.";
    return { status: "error", message: emailError, emailError, email };
  }

  const wait = throttleMinutes("subscribe");
  if (wait > 0) {
    return {
      status: "error",
      message: `Too many attempts. Please try again in ${wait} minute(s).`,
      emailError: "",
      email,
    };
  }

  const result = await submitForm(
    "subscribe",
    { email: parsed.data.email },
    buildSubscribeMail(parsed.data.email),
  );

  if (result.status === "sent") {
    return {
      status: "success",
      message: comingSoon.notify.success,
      emailError: "",
      email: "",
    };
  }
  return {
    status: "error",
    message:
      result.status === "rate-limited"
        ? waitMessage(result)
        : result.status === "not-configured"
          ? "The launch list is not connected to an email service yet. Please email us directly."
          : "We could not save your email. Please try again later or email us directly.",
    emailError: "",
    email,
  };
}
