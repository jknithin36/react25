import React, { useEffect, useRef, useState } from "react";
import "./timer.css";

const pad = (n) => n.toString().padStart(2, "0");

const Timer = ({ initialTime = 300, onTimeFinish }) => {
  const [time, setTime] = useState(initialTime); // time in seconds
  const [isRunning, setIsRunning] = useState(true);
  const intervalRef = useRef(null);

  // Start/stop ticking
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
            setIsRunning(false);
            onTimeFinish && onTimeFinish();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    return () => {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    };
  }, [isRunning, onTimeFinish]);

  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  function handlePauseAndResume() {
    setIsRunning((prev) => !prev);
  }

  function handleReset() {
    setTime(initialTime);
    setIsRunning(false); // reset but don't auto-run
  }

  function handleStop() {
    setTime(0);
    setIsRunning(false);
  }

  // simple progress (from full to zero)
  const pct = Math.max(
    0,
    Math.min(100, Math.round((time / initialTime) * 100))
  );

  return (
    <div className="tm-shell">
      <div className="tm-card" role="group" aria-label="Timer">
        <div className="tm-head">
          <h2 className="tm-title">Timer</h2>
          <span className={`tm-status ${isRunning ? "running" : "paused"}`}>
            {isRunning ? "Running" : "Paused"}
          </span>
        </div>

        <div className="tm-time" aria-live="polite">
          <span className="tm-mins">{pad(minutes)}</span>
          <span className="tm-sep">:</span>
          <span className="tm-secs">{pad(seconds)}</span>
        </div>

        <div className="tm-progress" aria-hidden="true">
          <div className="tm-progress-bar" style={{ width: `${pct}%` }} />
        </div>

        <div className="tm-actions">
          <button className="tm-btn" onClick={handlePauseAndResume}>
            {isRunning ? "Pause" : "Resume"}
          </button>
          <button className="tm-btn ghost" onClick={handleReset}>
            Reset
          </button>
          <button className="tm-btn danger" onClick={handleStop}>
            Stop
          </button>
        </div>
      </div>
    </div>
  );
};

export default Timer;
