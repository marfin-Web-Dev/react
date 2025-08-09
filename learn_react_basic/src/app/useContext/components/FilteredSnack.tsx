"use client";
import React, { useContext } from "react";
import { SnackContext } from "./snackProvider";

export default function FilteredSnack() {
  const snack = useContext(SnackContext);

  if (!snack) return null;

  const filtered = snack.filter(
    (snack: { description: string }) => snack.description === "Fast Food"
  );

  return (
    <div>
      <ul>
        {filtered.map((snack: any) => (
          <li key={snack.id}>{snack.title}</li>
        ))}
      </ul>
    </div>
  );
}
