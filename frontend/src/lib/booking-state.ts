/**
 * Types and the starting value of the Book a Call form state.
 * Kept apart from the Zod schema (booking-schema.ts, server only) so the browser bundle does not include Zod.
 */

export type BookingField =
  "name" | "email" | "callType" | "date" | "time" | "timezone" | "notes";

export interface BookingConfirmation {
  /** Start and end as ISO strings, so the browser can build the calendar links. */
  startIso: string;
  endIso: string;
  callLabel: string;
  minutes: number;
}

export interface BookingState {
  status: "idle" | "success" | "error";
  /** Message announced to screen readers and shown above the form. */
  message: string;
  fieldErrors: Partial<Record<BookingField, string>>;
  /** Values to keep in the form after a failed submit. Never contains the honeypot. */
  values: Record<BookingField, string>;
  confirmation: BookingConfirmation | null;
}

export const emptyBookingValues: BookingState["values"] = {
  name: "",
  email: "",
  callType: "",
  date: "",
  time: "",
  timezone: "",
  notes: "",
};

export const initialBookingState: BookingState = {
  status: "idle",
  message: "",
  fieldErrors: {},
  values: emptyBookingValues,
  confirmation: null,
};
