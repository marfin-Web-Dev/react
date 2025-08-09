"use client";
import { useEffect, useState, useRef } from "react";

export default function ClickCounter() {
  const [count, setCount] = useState(0);
  const [time, setTime] = useState(0);
  const inputRef = useRef(null);
  const prevCount = useRef();

  function handleClick() {
    setCount(count + 1);
  }

  useEffect(() => {
    inputRef.current.focus();
    const waktu = setInterval(() => {
      setTime((prevTime) => prevTime + 1);
    }, 1000);
    return () => {
      clearInterval(waktu);
    };
  }, []);
  useEffect(() => {
    prevCount.current = count; // tiap count berubah, simpen value sebelumnya
  }, [count]);

  return (
    <div>
      <div className=" bg-white text-black  font-bold w-1/2 mx-auto justify-center items-center text-center">
        <p>Hai ini adalah penggunaan useState pada counter</p>
        <h1>{count}</h1>
        <button className="bg-blue-500 rounded-xl p-2" onClick={handleClick}>
          Tambah
        </button>
        <h1>Count sekarang: {count}</h1>
        <h2>Count sebelumnya: {prevCount.current}</h2>
        <p>ini Detik ke {time}</p>
        <p>Silahkan ketik sesuatu</p>
        <input type="text" ref={inputRef} />
      </div>
    </div>
  );
}
