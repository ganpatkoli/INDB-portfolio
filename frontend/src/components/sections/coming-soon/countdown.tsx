import { useSyncExternalStore } from "react";

interface CountdownProps {
  /** ISO 8601 launch date with a time zone. */
  target: string;
  /** Shown instead of the numbers once the date has passed. */
  liveMessage: string;
}

function subscribe(onTick: () => void) {
  const id = window.setInterval(onTick, 1000);
  return () => window.clearInterval(id);
}

/** Whole seconds since the epoch. Stable within a second, so React only re-renders on each tick. */
const getNow = () => Math.floor(Date.now() / 1000);
/** 0 on the server: the first paint shows placeholders, so server and browser markup always match. */
const getServerNow = () => 0;

const pad = (value: number) => String(value).padStart(2, "0");

export function Countdown({ target, liveMessage }: CountdownProps) {
  const now = useSyncExternalStore(subscribe, getNow, getServerNow);
  const targetSeconds = Math.floor(Date.parse(target) / 1000);
  const ready = now !== 0 && Number.isFinite(targetSeconds);
  const remaining = ready ? Math.max(0, targetSeconds - now) : 0;

  if (ready && remaining === 0) {
    return <p className="cs-soon__live">{liveMessage}</p>;
  }

  const units = [
    { label: "Days", value: Math.floor(remaining / 86400) },
    { label: "Hours", value: Math.floor((remaining % 86400) / 3600) },
    { label: "Minutes", value: Math.floor((remaining % 3600) / 60) },
    { label: "Seconds", value: remaining % 60 },
  ];

  return (
    <div className="cs-soon__timer" role="timer" aria-label="Time until launch">
      {units.map((unit) => (
        <div className="cs-soon__unit" key={unit.label}>
          <span className="cs-soon__digits">{ready ? pad(unit.value) : "--"}</span>
          <span className="cs-soon__unit-label">{unit.label}</span>
        </div>
      ))}
    </div>
  );
}
