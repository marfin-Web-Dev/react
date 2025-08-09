"use client";
import { useProducts } from "@/Hooks/useProduct";

export default function ProductListPage() {
  const { data, isLoading, error } = useProducts();

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error</p>;

  return (
    <ul className=" bg-amber-400 border-2 list-disc">
      {data.map((p: any) => (
        <li className="" key={p.id}>
          {p.title}
        </li>
      ))}
    </ul>
  );
}
