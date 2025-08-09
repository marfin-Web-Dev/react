import React from "react";
import { MoodProvider } from "./components/MoodProvider";
import MoodSetter from "./components/MoodSetter";
import DisplayMood from "./components/MoodDisplay";

export default function SnackPage() {
  return (
    <MoodProvider>
      <DisplayMood />
      <MoodSetter />
    </MoodProvider>
  );
}
