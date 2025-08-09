"use client";
import { ReactNode, createContext, useState } from "react";

interface MoodContextType {
  mood: string;
  setMood: (newMood: string) => void;
}

export const MoodContext = createContext<MoodContextType | null>(null);

interface MoodProps {
  children: ReactNode;
}

export function MoodProvider({ children }: MoodProps) {
  const [mood, setMood] = useState("😐 Neutral");

  return (
    <MoodContext.Provider value={{ mood, setMood }}>
      {children}
    </MoodContext.Provider>
  );
}
