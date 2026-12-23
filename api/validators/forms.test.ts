import { describe, expect, it } from "vitest";
import {
  bookingPayloadSchema,
  contactPayloadSchema,
  subscribePayloadSchema,
  zodFieldErrors,
} from "./forms.js";

describe("api form payload validators", () => {
  it("accepts a valid contact payload", () => {
    const res = contactPayloadSchema.safeParse({
      name: "Alex Morgan",
      email: "alex@example.com",
      service: "UX/UI Design",
      phone: "+1 555-0100",
      company: "Studio",
      budget: "$5,000 - $10,000",
      message: "We would like to redesign our SaaS onboarding flow.",
    });
    expect(res.success).toBe(true);
  });

  it("rejects control characters in single-line contact fields", () => {
    const res = contactPayloadSchema.safeParse({
      name: "Alex\nBcc: evil@example.com",
      email: "alex@example.com",
      service: "UX/UI Design",
      message: "Valid message body here.",
    });
    expect(res.success).toBe(false);
    if (!res.success) {
      expect(zodFieldErrors(res.error.issues).name).toBeDefined();
    }
  });

  it("validates booking payloads and timezones", () => {
    const ok = bookingPayloadSchema.safeParse({
      name: "Taylor Reed",
      email: "taylor@example.com",
      callType: "intro",
      date: "2026-12-10",
      time: "10:00",
      timezone: "America/New_York",
      notes: "Discussing new web app",
    });
    expect(ok.success).toBe(true);

    const badTz = bookingPayloadSchema.safeParse({
      name: "Taylor Reed",
      email: "taylor@example.com",
      callType: "intro",
      date: "2026-12-10",
      time: "10:00",
      timezone: "Invalid/Zone",
    });
    expect(badTz.success).toBe(false);
  });

  it("validates subscriber emails", () => {
    expect(subscribePayloadSchema.safeParse({ email: "user@example.com" }).success).toBe(
      true,
    );
    expect(subscribePayloadSchema.safeParse({ email: "not-an-email" }).success).toBe(
      false,
    );
  });
});
