/** Form rules shared by the browser and the API, so both always agree. */
export const NAME_MESSAGE = "Please enter a valid name (letters only).";
export const PHONE_MESSAGE = "Enter a 10-digit mobile number, or start with + and your country code.";
export const EMAIL_MESSAGE = "Please enter a valid email address.";

const NAME = /^\p{L}[\p{L}\p{M} .'-]+$/u;
const EMAIL = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[A-Za-z]{2,}$/;

export const isName = (value) => NAME.test(value.trim());
export const isEmail = (value) => EMAIL.test(value.trim());

export function isPhone(value) {
  const text = value.trim();
  if (!/^\+?[0-9()\-. ]+$/.test(text)) return false;
  const digits = text.replace(/\D/g, "");
  if (/^(\d)\1+$/.test(digits)) return false;
  // Indian numbers: exactly ten digits starting 6-9, with an optional 0 or 91 in front.
  if (!text.startsWith("+")) return /^(0|91)?[6-9]\d{9}$/.test(digits);
  if (digits.startsWith("91")) return /^91[6-9]\d{9}$/.test(digits);
  return /^[1-9]\d{7,14}$/.test(digits);
}

/** Text such as a company, role or skill list must contain at least one letter. */
export const hasLetter = (value) => /\p{L}/u.test(value);
