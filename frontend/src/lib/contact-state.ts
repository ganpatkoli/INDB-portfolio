/**
 * Types and the starting value of the contact form state.
 * Kept apart from the Zod schema (schemas.ts) so the main browser bundle does not include Zod.
 */

export type ContactField =
  "name" | "email" | "phone" | "company" | "service" | "budget" | "message";

export interface ContactState {
  status: "idle" | "success" | "error";
  /** Message announced to screen readers and shown above the form. */
  message: string;
  fieldErrors: Partial<Record<ContactField, string>>;
  /** Values to keep in the form after a failed submit. Never contains the honeypot. */
  values: Record<ContactField, string>;
}

/** Every field empty. Also used to clear the form after a successful send. */
export const emptyValues: ContactState["values"] = {
  name: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  budget: "",
  message: "",
};

export const initialContactState: ContactState = {
  status: "idle",
  message: "",
  fieldErrors: {},
  values: emptyValues,
};
