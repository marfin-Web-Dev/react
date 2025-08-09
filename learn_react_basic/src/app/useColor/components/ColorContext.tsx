"use client";
import { createContext, ReactNode, useState } from "react";

interface ColorContextType {
  color: string;
  setColor: (newColor: string) => void;
}

export const colorContext = createContext<ColorContextType | null>(null);

export default function ColorProvider({ children }: { children: ReactNode }) {
  const [color, setColor] = useState("blue");

  return (
    <colorContext.Provider value={{ color, setColor }}>
      {children}
    </colorContext.Provider>
  );
}
