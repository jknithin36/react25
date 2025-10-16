import React, { useEffect, useState } from "react";
import "./clock.css";

const pad = (n) => n.toString().padStart(2, "0");

export default function DigitalClock({
  showSeconds = true,
  use12Hour = false,
  locale = undefined,
}) {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  let h = time.getHours();
  const ampm = use12Hour ? (h >= 12 ? "PM" : "AM") : "";
  if (use12Hour) h = h % 12 || 12;

  const hours = pad(h);
  const minutes = pad(time.getMinutes());
  const seconds = pad(time.getSeconds());

  const dateStr = time.toLocaleDateString(locale, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="dc-shell">
      <div className="dc-card" role="group" aria-label="Digital clock">
        <h1>Digital Clock</h1>
        <div className="dc-time" aria-live="polite">
          <span className="dc-hours">{hours}</span>
          <span className="dc-sep">:</span>
          <span className="dc-mins">{minutes}</span>
          {showSeconds && (
            <>
              <span className="dc-sep">:</span>
              <span className="dc-secs">{seconds}</span>
            </>
          )}
          {use12Hour && <span className="dc-ampm">{ampm}</span>}
        </div>
        <div className="dc-date">{dateStr}</div>
      </div>
    </div>
  );
}
