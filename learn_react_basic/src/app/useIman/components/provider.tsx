"use client";
import { createContext, ReactNode, useState } from "react";

interface ContextType {
  name: string;
}

export const Context = createContext<ContextType | null>(null);

export default function Function({ children }: { children: ReactNode }) {
  const [name, setName] = useState("rachel");
  return <Context.Provider value={name}>{children}</Context.Provider>;
}
