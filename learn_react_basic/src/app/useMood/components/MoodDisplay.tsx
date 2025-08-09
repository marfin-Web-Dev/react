"use client";
import { useContext } from "react";
import { MoodContext } from "./MoodProvider";
export default function DisplayMood() {
  const context = useContext(MoodContext);
  if (!context) return null;
  const { mood } = context;

  return <p>Current Mood is: {mood}</p>;
}
