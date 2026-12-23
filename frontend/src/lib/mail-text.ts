import type { BookingInput, ContactInput } from "./schemas";

/** Subject and plain-text body of a notification. Plain text only: nothing is ever read as HTML. */
export interface MailText {
  /** Fixed text written by us, never built from visitor input. */
  subject: string;
  text: string;
}

export function buildContactMail(input: ContactInput): MailText {
  return {
    subject: "New message from the website contact form",
    text: [
      `Name: ${input.name}`,
      `Email: ${input.email}`,
      ...(input.phone ? [`Phone: ${input.phone}`] : []),
      ...(input.company ? [`Company: ${input.company}`] : []),
      `Service: ${input.service}`,
      ...(input.budget ? [`Budget: ${input.budget}`] : []),
      "",
      input.message,
    ].join("\n"),
  };
}

export function buildSubscribeMail(email: string): MailText {
  return {
    subject: "New launch-list signup from the Coming Soon page",
    text: `Email: ${email}\n\nAdded from the Coming Soon page.`,
  };
}

/** Details of a booked call, already checked and formatted. */
export interface BookingMailDetails {
  input: BookingInput;
  callLabel: string;
  minutes: number;
  /** The time in the host's zone and in the visitor's zone, for example "Tue, Oct 14, 10:00 AM". */
  hostTime: string;
  visitorTime: string;
  startIso: string;
}

export function buildBookingMail({
  input,
  callLabel,
  minutes,
  hostTime,
  visitorTime,
  startIso,
}: BookingMailDetails): MailText {
  return {
    subject: "New call booked from the website",
    text: [
      `Call: ${callLabel} (${minutes} minutes)`,
      `When (our time): ${hostTime}`,
      `When (their time, ${input.timezone}): ${visitorTime}`,
      `Start (UTC): ${startIso}`,
      "",
      `Name: ${input.name}`,
      `Email: ${input.email}`,
      ...(input.notes ? ["", input.notes] : []),
    ].join("\n"),
  };
}
