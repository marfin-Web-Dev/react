"use client";

import { useState } from "react";

export default function Week2() {
  const [name, setName] = useState("");
  const [age, setAge] = useState(parseInt(""));
  const [gender, setGender] = useState("");

  const handleChangeName = (event) => {
    setName(event.target.value);
  };
  const handleChangeAge = (event) => {
    setAge(event.target.value);
  };
  const handleChangeGender = (event) => {
    setGender(event.target.value);
  };

  return (
    <div className="mx-auto bg-gray-800 w-1/2 p-4 m-4 rounded-xl">
      <p className="text-center font-bold">Formulir Biodata</p>
      <div className="grid grid-cols-2">
        <div>
          <p>Name</p>
          <input
            key={name}
            type="text"
            className="border rounded-l bg-slate-600 text-white border-hidden "
            onChange={handleChangeName}
            placeholder="Nama anda"
          />
          <p>Age</p>
          <input
            key={age}
            type="number"
            className="border rounded-l bg-slate-600 text-white border-hidden "
            onChange={handleChangeAge}
            placeholder="berikan umur anda"
          />
          <p>Gender</p>
          <input
            type="text"
            className="border rounded-l bg-slate-600 text-white border-hidden "
            onChange={handleChangeGender}
            placeholder="Jenis kelamin"
          />
        </div>
        <div>
          <p>Hasil input</p>
          <p>Name: {name}</p>
          <p>Age: {age}</p>
          <p>Gender: {gender}</p>
          <p>
            Halo, gue {name}, umur {age} tahun, gue {gender}.
          </p>
        </div>
      </div>
    </div>
  );
}
