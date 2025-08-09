"use client";
import { useEffect, useState } from "react";

export function Counter() {
  const [counter, setCounter] = useState(0);

  const handleClick = (tipe: string) => {
    if (tipe === "reset") return setCounter(0);

    if (tipe == "tambah") {
      setCounter(counter + 1);
    } else if (tipe == "kurang") {
      if (counter <= 0) {
        alert("sudah 0 bro");
      } else setCounter(counter - 1);
    }
  };
  useEffect(() => {
    console.log(`Angkanya naik + ${counter}`);
  }, [counter]);
  return (
    <div>
      <h1>Counter = {counter}</h1>

      <button
        className="bg-green-600 border"
        onClick={() => handleClick("tambah")}
      >
        Add 1 Number
      </button>
      <button
        className="bg-pink-700 border"
        onClick={() => handleClick("kurang")}
      >
        Remove 1 Number
      </button>
      <button
        className="bg-gray-600 border"
        onClick={() => handleClick("reset")}
      >
        Reset
      </button>
    </div>
  );
}
