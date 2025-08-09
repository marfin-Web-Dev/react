"use client";
import { useProducts } from "@/Hooks/useProduct";

export default function ProductGridPage() {
  const { data, isLoading, error } = useProducts();

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error</p>;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {data.map((p: any) => (
        <div key={p.id} className="border p-2 rounded shadow">
          <img src={p.image} className="h-32 mx-auto" />
          <p className="font-bold">{p.title}</p>
          <p>${p.price}</p>
        </div>
      ))}
    </div>
  );
}
