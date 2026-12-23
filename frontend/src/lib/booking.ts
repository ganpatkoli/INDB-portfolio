import type { BookingCallType, BookingContent } from "@/types/content";

/**
 * Date and time helpers for the Book a Call page. They are shared by the booking form (browser)
 * and the optional serverless handler (server/forms-handler.ts), so both always agree on which times can be booked.
 * Dates are plain "YYYY-MM-DD" strings in the host's time zone; times are "HH:MM" in that zone.
 */

export type BookingSchedule = Pick<
  BookingContent,
  "timezone" | "windowDays" | "minNoticeHours" | "availability"
>;

const DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;
const TIME_PATTERN = /^(\d{2}):(\d{2})$/;

export function isValidTimeZone(timeZone: string): boolean {
  try {
    new Intl.DateTimeFormat("en-US", { timeZone });
    return true;
  } catch {
    return false;
  }
}

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

function parseDate(date: string): { year: number; month: number; day: number } | null {
  const match = DATE_PATTERN.exec(date);
  if (!match) return null;
  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])];
  // Reject dates such as 2026-02-31 that JavaScript would silently roll over.
  const check = new Date(Date.UTC(year, month - 1, day));
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day
  ) {
    return null;
  }
  return { year, month, day };
}

/** Today's date in the given time zone. */
export function todayIn(timeZone: string, now: Date): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
  return parts;
}

export function addDays(date: string, amount: number): string {
  const parsed = parseDate(date);
  if (!parsed) return date;
  const next = new Date(Date.UTC(parsed.year, parsed.month - 1, parsed.day + amount));
  return `${next.getUTCFullYear()}-${pad(next.getUTCMonth() + 1)}-${pad(next.getUTCDate())}`;
}

/** 0 = Sunday ... 6 = Saturday. */
export function weekdayOf(date: string): number {
  const parsed = parseDate(date);
  if (!parsed) return -1;
  return new Date(Date.UTC(parsed.year, parsed.month - 1, parsed.day)).getUTCDay();
}

/** Difference, in milliseconds, between the zone's wall clock and UTC at the given instant. */
function zoneOffset(timeZone: string, instant: number): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(new Date(instant));
  const read = (type: string) => Number(parts.find((part) => part.type === type)?.value);
  const wallAsUtc = Date.UTC(
    read("year"),
    read("month") - 1,
    read("day"),
    read("hour"),
    read("minute"),
    read("second"),
  );
  return wallAsUtc - (instant - (instant % 1000));
}

/** The real moment (UTC) of a wall-clock date and time in a time zone. */
export function zonedTimeToUtc(
  date: string,
  time: string,
  timeZone: string,
): Date | null {
  const parsed = parseDate(date);
  const clock = TIME_PATTERN.exec(time);
  if (!parsed || !clock) return null;
  const guess = Date.UTC(
    parsed.year,
    parsed.month - 1,
    parsed.day,
    Number(clock[1]),
    Number(clock[2]),
  );
  // Two passes settle the offset when the guess lands on the other side of a daylight saving change.
  const first = guess - zoneOffset(timeZone, guess);
  return new Date(guess - zoneOffset(timeZone, first));
}

/** Days people can book: inside the booking window and with at least one open time left. */
export function getBookableDays(schedule: BookingSchedule, now: Date): string[] {
  const start = todayIn(schedule.timezone, now);
  const days: string[] = [];
  for (let offset = 0; offset <= schedule.windowDays; offset += 1) {
    const day = addDays(start, offset);
    if (getSlots(schedule, day, now).length > 0) days.push(day);
  }
  return days;
}

/** Open start times ("HH:MM", host time zone) on one day. Empty when the day is closed, past or too far ahead. */
export function getSlots(schedule: BookingSchedule, date: string, now: Date): string[] {
  const weekday = weekdayOf(date);
  if (weekday < 0) return [];
  const start = todayIn(schedule.timezone, now);
  const last = addDays(start, schedule.windowDays);
  if (date < start || date > last) return [];

  const earliest = now.getTime() + schedule.minNoticeHours * 60 * 60 * 1000;
  return (schedule.availability[weekday] ?? []).filter((time) => {
    const moment = zonedTimeToUtc(date, time, schedule.timezone);
    return moment !== null && moment.getTime() >= earliest;
  });
}

export function callTypeById(
  callTypes: BookingCallType[],
  id: string,
): BookingCallType | undefined {
  return callTypes.find((item) => item.id === id);
}

/** "Tue, Oct 14" for a host-zone date string. */
export function formatDay(
  date: string,
  options: Intl.DateTimeFormatOptions = {},
): string {
  const parsed = parseDate(date);
  if (!parsed) return date;
  return new Intl.DateTimeFormat("en-US", { timeZone: "UTC", ...options }).format(
    new Date(Date.UTC(parsed.year, parsed.month - 1, parsed.day)),
  );
}

/** "10:00 AM" for a moment, shown in a time zone. */
export function formatTime(moment: Date, timeZone: string): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "numeric",
    minute: "2-digit",
  }).format(moment);
}

/** "Tue, Oct 14, 10:00 AM" for a moment, shown in a time zone. */
export function formatMoment(moment: Date, timeZone: string): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(moment);
}

/** "Oct 14" style day of a moment in a time zone, used to flag slots that fall on another day for the visitor. */
export function dayKeyIn(moment: Date, timeZone: string): string {
  return todayIn(timeZone, moment);
}

function icsStamp(moment: Date): string {
  return moment
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "");
}

function icsEscape(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

/** A calendar file (.ics) with one event. */
export function buildIcs(input: {
  title: string;
  start: Date;
  end: Date;
  description: string;
}): string {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//INDB Tech Solutions//Book a Call//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${icsStamp(input.start)}-call@indbtech`,
    `DTSTAMP:${icsStamp(new Date())}`,
    `DTSTART:${icsStamp(input.start)}`,
    `DTEND:${icsStamp(input.end)}`,
    `SUMMARY:${icsEscape(input.title)}`,
    `DESCRIPTION:${icsEscape(input.description)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

/** Link that opens the event in Google Calendar. */
export function googleCalendarUrl(input: {
  title: string;
  start: Date;
  end: Date;
  description: string;
}): string {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: input.title,
    dates: `${icsStamp(input.start)}/${icsStamp(input.end)}`,
    details: input.description,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
