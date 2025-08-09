"use client";
import { useEffect, useState } from "react";
export function GreetingText() {
  const [greet, setGreet] = useState<string>("Loading...");

  useEffect(() => {
    const greets = setTimeout(() => {
      setGreet("Welcome");
    }, 3000);
    return () => clearTimeout(greets);
  }, []);

  return <div>{greet}</div>;
}
