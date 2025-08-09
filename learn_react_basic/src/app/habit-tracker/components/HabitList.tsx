"use client";
import { useEffect, useState } from "react";

const initialHabits = [
  { id: 1, title: "Hari ini saya akan masak ikan", status: "done" },
  { id: 2, title: "Hari ini saya akan masak Telur", status: "done" },
  { id: 3, title: "Hari ini saya akan masak Babi", status: "belum" },
];

export default function HabitList() {
  const [habits, setHabits] = useState(initialHabits);

  useEffect(() => {
    console.log("List updated 🌀");
  }, []);

  const toggleStatus = (id: number) => {
    const updated = habits.map((habit) =>
      habit.id === id
        ? {
            ...habit,
            status: habit.status === "done" ? "belum" : "done",
          }
        : habit
    );
    setHabits(updated);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-red-100">
      <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4 text-center text-lime-600">
          Habit Tracker 🧠
        </h1>
        <ul className="space-y-4">
          {habits.map((habit) => (
            <li
              key={habit.id}
              className="flex justify-between items-center border-b pb-2"
            >
              <div>
                <p className="font-medium">{habit.title}</p>
                <p
                  className={`text-sm ${
                    habit.status === "done" ? "text-blue-500" : "text-pink-500"
                  }`}
                >
                  Status: {habit.status}
                </p>
              </div>
              <button
                onClick={() => toggleStatus(habit.id)}
                className={`px-3 py-1 rounded-lg text-white font-semibold transition ${
                  habit.status === "done"
                    ? "bg-pink-500 hover:bg-pink-600"
                    : "bg-blue-500 hover:bg-blue-600"
                }`}
              >
                {habit.status === "done" ? "Mark Belum" : "Mark Done"}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
