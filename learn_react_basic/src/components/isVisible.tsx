"use client";
import { useState } from "react";

export function DeskripsiToggle() {
  const [isVisible, setIsVisible] = useState(false);

  const visible = () => {
    setIsVisible(!isVisible);
  };

  return (
    <div>
      <button className="bg-cyan-500 border flex p-2 " onClick={visible}>
        {isVisible ? "terlihat" : "tidak terlihat"}
      </button>

      {isVisible && <p>Ini deskripsi singkat</p>}
    </div>
  );
}
