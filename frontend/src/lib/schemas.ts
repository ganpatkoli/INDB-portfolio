import { z } from "zod";
import { isName, isPhone, NAME_MESSAGE, PHONE_MESSAGE } from "../../shared/rules.js";
import { bookingContent } from "../data/booking";
import { budgetOptions } from "../data/contact";
import { isValidTimeZone } from "./booking";

/**
 * Validation rules for the three forms. They run in the browser before sending, and again in
 * the optional serverless function (`server/forms-handler.ts`), so both always agree.
 * Imports are relative on purpose: the serverless bundle does not know the "@/" alias.
 * The browser loads this file only when a form is submitted, so Zod is not in the main bundle.
 */

/**
 * The notification email is plain text with one "Label: value" per line. A line break or other
 * control character inside a one-line field would let a script write extra, fake lines into it
 * (for example a second "Email:" line), so one-line fields refuse them. The browser inputs can
 * never produce them; only a hand-made request can.
 */
// eslint-disable-next-line no-control-regex
const CONTROL_CHARACTERS = /[\u0000-\u001F\u007F]/;
const ONE_LINE = "Please use a single line of text.";
const oneLine = (value: string): boolean => !CONTROL_CHARACTERS.test(value);

/** Free text may span lines (`\n`, `\r`, `\t`) but not carry other control characters. */
// eslint-disable-next-line no-control-regex
const TEXT_CONTROL_CHARACTERS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/;
const BAD_TEXT = "Please remove unsupported characters.";
const cleanText = (value: string): boolean => !TEXT_CONTROL_CHARACTERS.test(value);

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100, "Name is too long (100 characters max).")
    .refine(oneLine, ONE_LINE)
    .refine(isName, NAME_MESSAGE),
  email: z
    .string()
    .trim()
    .max(254, "Email is too long.")
    .pipe(z.email("Please enter a valid email address.")),
  service: z.string({ error: "Please choose a service." }).trim().min(1, "Please choose a service.").max(100),
  /** Optional. Digits and the usual phone punctuation only. */
  phone: z
    .string()
    .trim()
    .max(30, "Phone number is too long.")
    .refine((value) => value === "" || isPhone(value), PHONE_MESSAGE),
  company: z
    .string()
    .trim()
    .max(100, "Company name is too long (100 characters max).")
    .refine(oneLine, ONE_LINE),
  /** Optional: an empty string means "not chosen". */
  budget: z.union([z.enum(budgetOptions), z.literal("")], {
    error: "Please choose a budget from the list.",
  }),
  message: z
    .string()
    .trim()
    .min(10, "Please write at least 10 characters.")
    .max(2000, "Message is too long (2000 characters max).")
    .refine(cleanText, BAD_TEXT),
});

export type ContactInput = z.infer<typeof contactSchema>;

const callTypeIds = bookingContent.callTypes.map((item) => item.id);

export const bookingSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100, "Name is too long (100 characters max).")
    .refine(oneLine, ONE_LINE)
    .refine(isName, NAME_MESSAGE),
  email: z
    .string()
    .trim()
    .max(254, "Email is too long.")
    .pipe(z.email("Please enter a valid email address.")),
  callType: z
    .string()
    .refine((value) => callTypeIds.includes(value), "Please choose a call type."),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a day."),
  time: z.string().regex(/^\d{2}:\d{2}$/, "Please choose a time."),
  timezone: z
    .string()
    .max(64, "Time zone is too long.")
    .refine(isValidTimeZone, "Please choose a valid time zone."),
  /** Optional. */
  notes: z
    .string()
    .trim()
    .max(1000, "Notes are too long (1000 characters max).")
    .refine(cleanText, BAD_TEXT),
});

export type BookingInput = z.infer<typeof bookingSchema>;

export const subscribeSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .max(254, "Email is too long.")
    .pipe(z.email("Please enter a valid email address.")),
});
