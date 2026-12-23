import { describe, expect, it } from "vitest";
import {
  addDays,
  buildIcs,
  getSlots,
  googleCalendarUrl,
  isValidTimeZone,
  weekdayOf,
  zonedTimeToUtc,
} from "./booking";

describe("zonedTimeToUtc", () => {
  it("converts a wall-clock time in winter and in summer (daylight saving)", () => {
    expect(zonedTimeToUtc("2026-01-15", "10:00", "America/New_York")?.toISOString()).toBe(
      "2026-01-15T15:00:00.000Z",
    );
    expect(zonedTimeToUtc("2026-07-01", "10:00", "America/New_York")?.toISOString()).toBe(
      "2026-07-01T14:00:00.000Z",
    );
  });

  it("handles zones without daylight saving and half-hour offsets", () => {
    expect(zonedTimeToUtc("2026-01-15", "10:00", "Asia/Dhaka")?.toISOString()).toBe(
      "2026-01-15T04:00:00.000Z",
    );
    expect(zonedTimeToUtc("2026-01-15", "10:00", "Asia/Kolkata")?.toISOString()).toBe(
      "2026-01-15T04:30:00.000Z",
    );
  });

  it("rejects malformed times and dates that would silently roll over", () => {
    expect(zonedTimeToUtc("2026-02-31", "10:00", "UTC")).toBeNull();
    expect(zonedTimeToUtc("2026-13-01", "10:00", "UTC")).toBeNull();
    expect(zonedTimeToUtc("2026-01-15", "10am", "UTC")).toBeNull();
    expect(zonedTimeToUtc("not-a-date", "10:00", "UTC")).toBeNull();
  });
});

describe("date helpers", () => {
  it("adds days across month and year ends", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDays("2026-03-01", -1)).toBe("2026-02-28");
  });

  it("finds the weekday, or -1 for an invalid date", () => {
    expect(weekdayOf("2026-10-15")).toBe(4); // Thursday
    expect(weekdayOf("2026-02-31")).toBe(-1);
  });

  it("validates time zone names", () => {
    expect(isValidTimeZone("Europe/Berlin")).toBe(true);
    expect(isValidTimeZone("Mars/Olympus")).toBe(false);
    expect(isValidTimeZone("")).toBe(false);
  });
});

describe("getSlots", () => {
  const schedule = {
    timezone: "UTC",
    windowDays: 7,
    minNoticeHours: 12,
    availability: { 4: ["09:00", "10:00", "15:00"] },
  };

  it("hides times inside the notice period and days outside the window", () => {
    const now = new Date("2026-10-15T08:00:00Z"); // a Thursday
    // 09:00 and 10:00 today are under 12 hours away; only 15:00... is also under 12h (7h away).
    expect(getSlots(schedule, "2026-10-15", now)).toEqual([]);
    // Next Thursday is inside the 7-day window and fully open.
    expect(getSlots(schedule, "2026-10-22", now)).toEqual(["09:00", "10:00", "15:00"]);
    // The Thursday after that is beyond the window; yesterday is in the past.
    expect(getSlots(schedule, "2026-10-29", now)).toEqual([]);
    expect(getSlots(schedule, "2026-10-14", now)).toEqual([]);
  });
});

describe("calendar exports", () => {
  const event = {
    title: "Intro call; with, INDB Tech Solutions",
    start: new Date("2026-10-20T14:00:00Z"),
    end: new Date("2026-10-20T14:30:00Z"),
    description: "Line one\nLine two",
  };

  it("escapes special characters in the .ics file", () => {
    const ics = buildIcs(event);
    expect(ics).toContain("SUMMARY:Intro call\\; with\\, INDB Tech Solutions");
    expect(ics).toContain("DESCRIPTION:Line one\\nLine two");
    expect(ics).toContain("DTSTART:20261020T140000Z");
    expect(ics.startsWith("BEGIN:VCALENDAR\r\n")).toBe(true);
  });

  it("builds a Google Calendar link on the official host", () => {
    const url = new URL(googleCalendarUrl(event));
    expect(url.origin).toBe("https://calendar.google.com");
    expect(url.searchParams.get("dates")).toBe("20261020T140000Z/20261020T143000Z");
  });
});
