"use client";
import { createContext, ReactNode } from "react";
import { useState } from "react";

const data = [
  { id: 1, title: "Burgir", description: "Fast Food" },
  { id: 2, title: "Tacos", description: "Fast Food" },
  { id: 3, title: "Pemen", description: "Candy" },
  { id: 4, title: "Croissant", description: "Pastry" },
  { id: 5, title: "Donat", description: "Pastry" },
  { id: 6, title: "Pizza", description: "Fast Food" },
];

export const SnackContext = createContext();

export default function SnackProvider({ children }: { children: ReactNode }) {
  const [snack, setSnack] = useState(data);

  return (
    <SnackContext.Provider value={snack}>{children}</SnackContext.Provider>
  );
}
