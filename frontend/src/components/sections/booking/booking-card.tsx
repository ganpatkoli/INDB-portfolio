import { useActionState, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { bookCall } from "@/lib/form-actions";
import {
  buildIcs,
  callTypeById,
  dayKeyIn,
  formatDay,
  formatMoment,
  formatTime,
  getBookableDays,
  getSlots,
  googleCalendarUrl,
  zonedTimeToUtc,
} from "@/lib/booking";
import { initialBookingState, type BookingField } from "@/lib/booking-state";
import type { BookingContent } from "@/types/content";

interface BookingCardProps {
  content: Pick<
    BookingContent,
    | "callTypes"
    | "timezone"
    | "timezones"
    | "windowDays"
    | "minNoticeHours"
    | "availability"
  >;
}

/**
 * The visitor's clock and time zone. They only exist in the browser, so the server renders a
 * placeholder and the real values appear right after hydration (no mismatch, no effect needed).
 * The value is refreshed every few minutes so a page left open does not offer past times.
 */
interface ClientInfo {
  at: number;
  timeZone: string;
}

let clientInfo: ClientInfo | null = null;

function getClientInfo(): ClientInfo {
  const now = Date.now();
  if (!clientInfo || now - clientInfo.at > 5 * 60 * 1000) {
    clientInfo = { at: now, timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone };
  }
  return clientInfo;
}

const subscribeNever = () => () => {};
const getServerInfo = () => null;

function zoneLabel(timeZone: string): string {
  return timeZone.replace(/_/g, " ").replace("/", " / ");
}

export function BookingCard({ content }: BookingCardProps) {
  const {
    callTypes,
    timezone: hostZone,
    timezones,
    windowDays,
    minNoticeHours,
    availability,
  } = content;
  const [state, formAction, pending] = useActionState(bookCall, initialBookingState);
  const info = useSyncExternalStore(subscribeNever, getClientInfo, getServerInfo);
  const summaryRef = useRef<HTMLDivElement>(null);

  const [callTypeId, setCallTypeId] = useState(
    state.values.callType || callTypes[0]?.id || "",
  );
  const [pickedDay, setPickedDay] = useState("");
  const [pickedTime, setPickedTime] = useState("");
  const [pickedZone, setPickedZone] = useState("");
  const [dismissed, setDismissed] = useState("");

  const schedule = { timezone: hostZone, windowDays, minNoticeHours, availability };
  const now = info ? new Date(info.at) : null;
  const days = now ? getBookableDays(schedule, now) : [];
  const day = days.includes(pickedDay) ? pickedDay : (days[0] ?? "");
  const slots = now && day ? getSlots(schedule, day, now) : [];
  const time = slots.includes(pickedTime) ? pickedTime : "";
  const zone = pickedZone || info?.timeZone || hostZone;
  const callType = callTypeById(callTypes, callTypeId);

  // Zones offered in the picker: the visitor's own first, then the list, without repeats.
  const zoneOptions = Array.from(new Set([info?.timeZone ?? hostZone, ...timezones]));

  const start = day && time ? zonedTimeToUtc(day, time, hostZone) : null;
  const end =
    start && callType ? new Date(start.getTime() + callType.minutes * 60 * 1000) : null;

  const confirmation =
    state.confirmation && state.confirmation.startIso !== dismissed
      ? state.confirmation
      : null;

  // Move focus to the result after a submit so keyboard and screen reader users hear it.
  useEffect(() => {
    if (state.status !== "idle") summaryRef.current?.focus();
  }, [state]);

  const fieldError = (field: BookingField) =>
    state.fieldErrors[field] ? (
      <p className="cs-form-error" id={`book-${field}-error`}>
        {state.fieldErrors[field]}
      </p>
    ) : null;

  const describedBy = (field: BookingField) =>
    state.fieldErrors[field] ? `book-${field}-error` : undefined;

  if (confirmation) {
    const confirmedStart = new Date(confirmation.startIso);
    const confirmedEnd = new Date(confirmation.endIso);
    const calendar = {
      title: `${confirmation.callLabel} with INDB Tech Solutions`,
      start: confirmedStart,
      end: confirmedEnd,
      description: "Video call. A confirmation and the meeting link follow by email.",
    };
    const downloadIcs = () => {
      const blob = new Blob([buildIcs(calendar)], {
        type: "text/calendar;charset=utf-8",
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "indb-tech-call.ics";
      link.click();
      URL.revokeObjectURL(url);
    };

    return (
      <div
        className="cs-book-card cs-book-done"
        role="status"
        ref={summaryRef}
        tabIndex={-1}
      >
        <span className="cs-book-done-icon" aria-hidden>
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M5.5 12.5l4.2 4.2 8.8-9"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <h3>You are booked in</h3>
        <p className="cs-book-done-when">
          {formatMoment(confirmedStart, zone)}
          <span>
            {" "}
            · {confirmation.minutes} min · {confirmation.callLabel}
          </span>
        </p>
        <p>{state.message} Check your inbox for the details.</p>
        <div className="cs-book-done-actions">
          <a
            className="cs-pricing-btn"
            href={googleCalendarUrl(calendar)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Add to Google Calendar
          </a>
          <button type="button" className="cs-book-ghost" onClick={downloadIcs}>
            Download .ics
          </button>
          <button
            type="button"
            className="cs-book-ghost"
            onClick={() => setDismissed(confirmation.startIso)}
          >
            Book another time
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      className="cs-book-card cs-contact-form"
      action={formAction}
      aria-busy={pending}
    >
      <div
        ref={summaryRef}
        tabIndex={-1}
        role={state.status === "error" ? "alert" : "status"}
        className={`cs-form-status${state.status === "idle" ? "" : ` is-${state.status}`}`}
      >
        {state.message}
      </div>

      {/* 1. Call type */}
      <fieldset className="cs-book-step">
        <legend>
          <span className="cs-book-num">1</span>
          Choose a call
        </legend>
        <div className="cs-book-types">
          {callTypes.map((item) => (
            <div key={item.id}>
              <input
                className="visually-hidden"
                type="radio"
                name="callType"
                id={`book-type-${item.id}`}
                value={item.id}
                checked={callTypeId === item.id}
                onChange={() => setCallTypeId(item.id)}
              />
              <label htmlFor={`book-type-${item.id}`}>
                <strong>{item.label}</strong>
                <span className="cs-book-min">{item.minutes} min</span>
                <span className="cs-book-type-text">{item.text}</span>
              </label>
            </div>
          ))}
        </div>
        {fieldError("callType")}
      </fieldset>

      {/* 2. Day and time */}
      <fieldset className="cs-book-step">
        <legend>
          <span className="cs-book-num">2</span>
          Pick a day and time
        </legend>

        {days.length === 0 ? (
          <div className="cs-book-skeleton" aria-hidden>
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
        ) : (
          <>
            <div className="cs-book-days">
              {days.map((item) => (
                <div key={item}>
                  <input
                    className="visually-hidden"
                    type="radio"
                    name="date"
                    id={`book-day-${item}`}
                    value={item}
                    checked={day === item}
                    onChange={() => setPickedDay(item)}
                  />
                  <label htmlFor={`book-day-${item}`}>
                    <span className="cs-book-day-name">
                      {formatDay(item, { weekday: "short" })}
                    </span>
                    <span className="cs-book-day-num">
                      {formatDay(item, { day: "numeric" })}
                    </span>
                    <span className="cs-book-day-month">
                      {formatDay(item, { month: "short" })}
                    </span>
                  </label>
                </div>
              ))}
            </div>
            {fieldError("date")}

            <div className="cs-book-zone">
              <label htmlFor="book-timezone">Times shown in</label>
              <div className="cs-book-zone-select">
                <select
                  id="book-timezone"
                  name="timezone"
                  value={zone}
                  onChange={(event) => setPickedZone(event.target.value)}
                  aria-describedby={describedBy("timezone")}
                >
                  {zoneOptions.map((option) => (
                    <option key={option} value={option}>
                      {zoneLabel(option)}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            {fieldError("timezone")}

            <div className="cs-book-slots" role="radiogroup" aria-label="Available times">
              {slots.map((item) => {
                const moment = zonedTimeToUtc(day, item, hostZone);
                if (!moment) return null;
                // A time can fall on another calendar day for the visitor; say so instead of hiding it.
                const otherDay = dayKeyIn(moment, zone) !== day;
                return (
                  <div key={item}>
                    <input
                      className="visually-hidden"
                      type="radio"
                      name="time"
                      id={`book-time-${item}`}
                      value={item}
                      checked={time === item}
                      onChange={() => setPickedTime(item)}
                    />
                    <label htmlFor={`book-time-${item}`}>
                      {formatTime(moment, zone)}
                      {otherDay ? (
                        <span className="cs-book-slot-day">
                          {dayKeyIn(moment, zone) > day ? "next day" : "previous day"}
                        </span>
                      ) : null}
                    </label>
                  </div>
                );
              })}
            </div>
            {fieldError("time")}
          </>
        )}
      </fieldset>

      {/* 3. Details */}
      <fieldset className="cs-book-step">
        <legend>
          <span className="cs-book-num">3</span>
          Your details
        </legend>
        <ul>
          <li className="grid grid-2">
            <div>
              <label className="visually-hidden" htmlFor="book-name">
                Name
              </label>
              <input
                id="book-name"
                name="name"
                type="text"
                placeholder="Name"
                autoComplete="name"
                required
                maxLength={100}
                defaultValue={state.values.name}
                aria-invalid={state.fieldErrors.name ? true : undefined}
                aria-describedby={describedBy("name")}
              />
              {fieldError("name")}
            </div>
            <div>
              <label className="visually-hidden" htmlFor="book-email">
                Email
              </label>
              <input
                id="book-email"
                name="email"
                type="email"
                placeholder="Email"
                autoComplete="email"
                required
                maxLength={254}
                defaultValue={state.values.email}
                aria-invalid={state.fieldErrors.email ? true : undefined}
                aria-describedby={describedBy("email")}
              />
              {fieldError("email")}
            </div>
          </li>
          <li>
            <label className="visually-hidden" htmlFor="book-notes">
              What would you like to talk about? (optional)
            </label>
            <textarea
              id="book-notes"
              name="notes"
              placeholder="What would you like to talk about? (optional)"
              maxLength={1000}
              defaultValue={state.values.notes}
              aria-invalid={state.fieldErrors.notes ? true : undefined}
              aria-describedby={describedBy("notes")}
            />
            {fieldError("notes")}
          </li>
          {/* Honeypot: hidden from people and assistive technology, filled in by bots. */}
          <li className="cs-hp" aria-hidden="true">
            <label htmlFor="book-website">Leave this field empty</label>
            <input
              id="book-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </li>
        </ul>
      </fieldset>

      <div className="cs-book-confirm">
        <p className="cs-book-summary" aria-live="polite">
          {start && end && callType ? (
            <>
              <strong>{formatMoment(start, zone)}</strong>
              <span>
                {" "}
                to {formatTime(end, zone)} · {callType.label}
              </span>
            </>
          ) : (
            "Choose a day and time to continue."
          )}
        </p>
        <button className="cs-submit-btn" type="submit" disabled={pending || !time}>
          <span>{pending ? "Booking…" : "Confirm booking"}</span>
        </button>
      </div>
    </form>
  );
}
