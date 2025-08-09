"use client";
import { useContext } from "react";
import { colorContext } from "./ColorContext";

export default function DisplayColor() {
  const context = useContext(colorContext);

  if (!context) return <p>Loadin...</p>;

  function handleColor(color: string) {}

  return (
    <div>
      <p>{`The Color is ${context.color}`}</p>
      <button onClick={() => handleColor("red")} className="bg-red-300">
        Ganti warna
      </button>
    </div>
  );
}
