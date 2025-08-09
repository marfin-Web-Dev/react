"use client";
import { MoodContext } from "./MoodProvider";
import React, { useContext } from "react";

export default function MoodSetter() {
  const context = useContext(MoodContext);

  if (!context) return null;

  const { mood, setMood } = context;

  return (
    <div>
      <button onClick={() => setMood("😊 Happy")}> Ganti Mood Happy</button>{" "}
      <br />
      <button onClick={() => setMood("😢 Sad")}> Ganti Mood Sad</button> <br />
      <button onClick={() => setMood("😠 Angry")}> Ganti Mood Angry</button>
    </div>
  );
}
