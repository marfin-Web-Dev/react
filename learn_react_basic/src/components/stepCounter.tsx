"use client";
import { useState } from "react";

export function StepCounter() {
  const [timeTwo, setTimeTwo] = useState(0);

  const timesTwo = (tipe: string) => {
    if (timeTwo < 10 && tipe === "pencet") {
      setTimeTwo(timeTwo + 2);
    }
  };

  return (
    <div>
      <h1>Total Langkah {timeTwo}</h1>
      <button
        className="bg-blue-800 border flex"
        onClick={() => timesTwo("pencet")}
      >
        click me
      </button>
      {timeTwo > 10 && <p className="text-white">Udah Cukup bro!!!</p>}
    </div>
  );
}
