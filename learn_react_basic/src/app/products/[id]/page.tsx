"use client";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";

export default function ProductDetailPage() {
  const { id } = useParams();

  const { data, isLoading, error } = useQuery({
    queryKey: ["product", id],
    queryFn: async () => {
      const res = await fetch(`https://fakestoreapi.com/products/${id}`);
      if (!res.ok) throw new Error("Failed to fetch");
      return res.json();
    },
  });

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error</p>;

  return (
    <div className="p-4">
      <img src={data.image} className="h-48 mb-4" />
      <h1 className="text-xl font-bold">{data.title}</h1>
      <p className="text-sm">{data.description}</p>
      <p className="font-semibold mt-2">${data.price}</p>
    </div>
  );
}
