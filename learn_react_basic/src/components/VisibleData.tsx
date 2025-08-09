"use client";
import { useState } from "react";

const data = [
  { id: 1, title: "game", description: "Valorant" },
  { id: 2, title: "game", description: "GTA V" },
  { id: 3, title: "game", description: "Roblox" },
];

export function VisibleData() {
  const [toggle, setToggle] = useState<number[]>([]);

  const isToggle = (id: number) => {
    setToggle((isId) =>
      isId.includes(id) ? isId.filter((itemId) => itemId !== id) : [...isId, id]
    );
    console.log(toggle);
  };

  return (
    <div>
      {data.map((item) => (
        <ul key={item.id}>
          <li>{item.title}</li>
          <button
            className="bg-violet-500 border"
            onClick={() => isToggle(item.id)}
          >
            {toggle.includes(item.id)
              ? "Sembunyikan Deskripsi"
              : " Tunjukan Deskripsi"}
          </button>

          {toggle.includes(item.id) && <p>{item.description}</p>}
        </ul>
      ))}
    </div>
  );
}
