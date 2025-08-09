"use client";
import { useEffect, useState } from "react";

export function DataFetching() {
  const [state, setState] = useState<{ name: string }[]>([]);

  useEffect(() => {
    async function some() {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      const data = await res.json();
      setState(data);
    }
    some();
  }, []);

  return (
    <div>
      <ul>
        {state.map((user, index) => (
          <li className="list-decimal" key={index}>
            {user.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
