"use client";
import { useEffect, useState } from "react";

export function LiveClock() {
  const [clock, setClock] = useState<string>(new Date().toLocaleTimeString());

  useEffect(() => {
    const interval = setInterval(() => {
      setClock(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h1>INI WAKTUNYA {clock}</h1>
    </div>
  );
}
