import { z } from "zod";
import { isName, isPhone, NAME_MESSAGE, PHONE_MESSAGE } from "../../shared/rules.js";

// eslint-disable-next-line no-control-regex
const CONTROL_CHARACTERS = /[\u0000-\u001F\u007F]/;
const oneLine = (value) => !CONTROL_CHARACTERS.test(value);

// eslint-disable-next-line no-control-regex
const TEXT_CONTROL_CHARACTERS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/;
const cleanText = (value) => !TEXT_CONTROL_CHARACTERS.test(value);

export const contactPayloadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100, "Name is too long (100 characters max).")
    .refine(oneLine, "Please use a single line of text.")
    .refine(isName, NAME_MESSAGE),
  email: z
    .string()
    .trim()
    .max(254, "Email is too long.")
    .pipe(z.email("Please enter a valid email address.")),
  service: z.string().trim().min(1, "Please choose a service.").max(100),
  phone: z
    .string()
    .trim()
    .max(30, "Phone number is too long.")
    .refine((value) => value === "" || isPhone(value), PHONE_MESSAGE)
    .optional()
    .default(""),
  company: z
    .string()
    .trim()
    .max(100, "Company name is too long (100 characters max).")
    .refine(oneLine, "Please use a single line of text.")
    .optional()
    .default(""),
  budget: z.string().trim().max(100).optional().default(""),
  message: z
    .string()
    .trim()
    .min(10, "Please write at least 10 characters.")
    .max(2000, "Message is too long (2000 characters max).")
    .refine(cleanText, "Please remove unsupported characters."),
});

export const bookingPayloadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100, "Name is too long (100 characters max).")
    .refine(oneLine, "Please use a single line of text.")
    .refine(isName, NAME_MESSAGE),
  email: z
    .string()
    .trim()
    .max(254, "Email is too long.")
    .pipe(z.email("Please enter a valid email address.")),
  callType: z.string().trim().min(1, "Please choose a call type.").max(64),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a day."),
  time: z.string().regex(/^\d{2}:\d{2}$/, "Please choose a time."),
  timezone: z
    .string()
    .trim()
    .min(1)
    .max(64, "Time zone is too long.")
    .refine((tz) => {
      try {
        new Intl.DateTimeFormat("en-US", { timeZone: tz });
        return true;
      } catch {
        return false;
      }
    }, "Please choose a valid time zone."),
  notes: z
    .string()
    .trim()
    .max(1000, "Notes are too long (1000 characters max).")
    .refine(cleanText, "Please remove unsupported characters.")
    .optional()
    .default(""),
});

export const subscribePayloadSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .max(254, "Email is too long.")
    .pipe(z.email("Please enter a valid email address.")),
});

export function zodFieldErrors(issues) {
  const fieldErrors = {};
  for (const issue of issues) {
    const field = issue.path[0];
    if (typeof field === "string" && !(field in fieldErrors)) {
      fieldErrors[field] = issue.message;
    }
  }
  return fieldErrors;
}
