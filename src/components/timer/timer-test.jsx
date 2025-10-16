import React from "react";
import Timer from "./timer"; // timer.jsx
import "./timer.css";

const Timertest = () => {
  function handleTimeFinish() {
    // e.g., toast("Time's up!");
    console.log("Timer finished");
  }

  return (
    <main className="tm-shell">
      <div>
        <h1 style={{ textAlign: "center", marginBottom: 12 }}>StopWatch</h1>
        <Timer initialTime={300} onTimeFinish={handleTimeFinish} />
      </div>
    </main>
  );
};

export default Timertest;
