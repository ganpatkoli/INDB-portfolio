/**
 * Types and the starting value of the launch-list form state.
 * Kept apart from the Zod schema (subscribe-schema.ts, server only) so the browser bundle does not include Zod.
 */

export interface SubscribeState {
  status: "idle" | "success" | "error";
  /** Announced to screen readers and shown under the field. */
  message: string;
  /** Error for the email field only; empty when the field is valid. */
  emailError: string;
  /** Kept in the field after a failed submit. */
  email: string;
}

export const initialSubscribeState: SubscribeState = {
  status: "idle",
  message: "",
  emailError: "",
  email: "",
};
