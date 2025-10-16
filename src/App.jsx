import React from "react";
import Pagination from "./components/pagination/pagination";
import PaginationTest from "./components/pagination/paginationtest";
import DigitalClock from "./components/digital-clock/clock";
import Timertest from "./components/timer/timer-test";

const App = () => {
  return (
    <div>
      <PaginationTest />
      <DigitalClock />
      <Timertest />
    </div>
  );
};

export default App;
