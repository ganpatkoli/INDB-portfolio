import { z } from "zod";
import { hasLetter, isName, isPhone, NAME_MESSAGE, PHONE_MESSAGE } from "../../shared/rules.js";

const text = (label, min, max) =>
  z
    .string()
    .trim()
    .min(min, `Please enter ${label}.`)
    .max(max, `Too long (${max} characters max).`);

const email = z
  .string()
  .trim()
  .max(254)
  .pipe(z.email("Please enter a valid email address."));

const phone = z.string().trim().max(20).refine(isPhone, PHONE_MESSAGE);
const person = text("your name", 2, 100).refine(isName, NAME_MESSAGE);
const words = (label, max) => text(label, 2, max).refine(hasLetter, `Please enter ${label}.`);

export const MODELS = ["IT Outsourcing", "Staff Augmentation", "Dedicated Development Team", "Not sure yet"];

export const requirementSchema = z.object({
  company: words("your company name", 120),
  name: person,
  email,
  phone,
  model: z.enum(MODELS, { error: "Please choose a model." }),
  roles: words("the skills or roles you need", 300),
  headcount: z.coerce.number().int().min(1, "At least 1.").max(500),
  duration: z.string().trim().max(100).optional().default(""),
  message: text("a few lines about the requirement", 10, 2000),
});

export const applicationSchema = z.object({
  name: person,
  email,
  phone,
  role: words("the role you want", 120),
  experience: text("your experience", 1, 60),
  skills: words("your skills", 500),
  location: z.string().trim().max(120).optional().default(""),
  portfolio: z
    .string()
    .trim()
    .max(300)
    .regex(/^(https?:\/\/\S+)?$/, "Use a full link starting with https://")
    .optional()
    .default(""),
  message: z.string().trim().max(2000).optional().default(""),
});
