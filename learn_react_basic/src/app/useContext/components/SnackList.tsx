"use client";
import { useContext } from "react";
import { SnackContext } from "./snackProvider";
import FilteredSnack from "./FilteredSnack";
export default function SnackList() {
  const makanan = useContext(SnackContext);

  return (
    <div>
      <p>{`Makanan terbaik adalah: ${makanan}`}</p>
      <ol>
        {makanan.map((item) => (
          <li key={item.id}>
            <div className="bg-gray-600 text-justify border rounded-2xl">
              <h3>
                The food name is {item.title} and its categorized as{" "}
                {item.description}{" "}
              </h3>
            </div>
          </li>
        ))}
      </ol>
      <p>INI DIBAWAH VERSI FILTER</p>
      <FilteredSnack />
    </div>
  );
}
