import { useState, type FocusEvent, type FormEvent } from "react";
import { EMAIL_MESSAGE, hasLetter, isEmail, isName, isPhone, NAME_MESSAGE, PHONE_MESSAGE } from "../../../shared/rules.js";

type Field = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

const TEXT_FIELDS = ["company", "role", "roles", "skills"];

/** The message for one field, or "" when the value is fine. */
export function fieldMessage(field: Field): string {
  const value = field.value.trim();
  if (field instanceof HTMLInputElement && field.type === "file") {
    const file = field.files?.[0];
    if (!file) return field.required ? "Please attach your CV." : "";
    if (!/\.(pdf|docx?)$/i.test(file.name)) return "Upload a PDF, DOC or DOCX file.";
    return file.size > 5 * 1024 * 1024 ? "CV must be 5 MB or smaller." : "";
  }
  if (!value) return field.required ? "This field is required." : "";
  if (field.name === "name") return isName(value) ? "" : NAME_MESSAGE;
  if (field.name === "email") return isEmail(value) ? "" : EMAIL_MESSAGE;
  if (field.name === "phone") return isPhone(value) ? "" : PHONE_MESSAGE;
  if (TEXT_FIELDS.includes(field.name) && !hasLetter(value)) return "Please enter text, not only numbers.";
  if (field.name === "message" && value.length < 10) return "Please write at least 10 characters.";
  if (field.name === "portfolio" && !/^https?:\/\/\S+\.\S+/.test(value)) return "Use a full link starting with https://";
  return "";
}

const isField = (target: unknown): target is Field =>
  (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement) &&
  target.name !== "" &&
  target.name !== "website";

/**
 * Checks each field as the visitor leaves it. Spread `bind` on the form and show
 * `live[name] ?? serverError`.
 */
export function useLiveErrors() {
  const [live, setLive] = useState<Partial<Record<string, string>>>({});
  const set = (name: string, message: string) => setLive((all) => ({ ...all, [name]: message }));

  const bind = {
    // A new submit brings fresh results, so earlier per-field messages are dropped.
    onSubmit: () => setLive({}),
    onBlur(event: FocusEvent<HTMLFormElement>) {
      const field: unknown = event.target;
      if (isField(field) && field.value !== "") set(field.name, fieldMessage(field));
    },
    onInput(event: FormEvent<HTMLFormElement>) {
      const field: unknown = event.target;
      if (!isField(field)) return;
      // A phone box never takes letters.
      if (field.name === "phone") field.value = field.value.replace(/[^0-9+()\-. ]/g, "");
      if (live[field.name] || field.type === "file") set(field.name, fieldMessage(field));
    },
  };

  /** Checks every field; returns false (and shows the messages) when any is wrong. */
  function validate(form: HTMLFormElement): boolean {
    const messages: Record<string, string> = {};
    for (const element of Array.from(form.elements)) {
      if (isField(element)) messages[element.name] = fieldMessage(element);
    }
    setLive(messages);
    const first = Object.keys(messages).find((name) => messages[name]);
    if (first) (form.elements.namedItem(first) as HTMLElement | null)?.focus();
    return !first;
  }

  return { live, bind, validate };
}
