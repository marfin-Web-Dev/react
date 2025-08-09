"use client";
import { useState } from "react";

export default function Awal() {
  const [name, setName] = useState("arfin");
  const [count, setCount] = useState(0);

  function reset() {
    setCount(0);
  }

  return (
    <div className="text-center p-4 bg-white text-black font-bold w-1/2 mx-auto m-4 rounded-2xl">
      <p>{`Hai ${name}`}</p>
      <h3>Angka saat ini: {count}</h3>
      <div className="gap-3">
        <button
          className="bg-green-600 p-2 rounded-xl"
          onClick={() => setCount(count + 1)}
        >
          Tambah
        </button>
        <button
          className="bg-red-600 p-2 rounded-xl"
          onClick={() => setCount(count - 1)}
        >
          Kurang
        </button>
        <button className="bg-gray-600 p-2 rounded-xl" onClick={reset}>
          Reset
        </button>
      </div>
    </div>
  );
}
