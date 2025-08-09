"use client";
import { useEffect, useRef, useState } from "react";

export function UseRef() {
  const [count, setCount] = useState(0);
  const clickCount = useRef(0);

  useEffect(() => {
    console.log(count);
    console.log(clickCount.current);
  }, [count]);

  function handleClick() {
    clickCount.current += 1;
    setCount(count + 1);
  }

  return (
    <div>
      <div>{count}</div>
      <button onClick={handleClick}>Count Up</button>
    </div>
  );
}
