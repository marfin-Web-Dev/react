"use client";
import { useContext } from "react";
import { Context } from "./provider";

export default function Pemanggil() {
  const value = useContext(Context);
  return (
    <div>
      <h1>{`HAI NAMA SAYA ADALAH ${value}`}</h1>
    </div>
  );
}
