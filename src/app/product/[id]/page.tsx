import { notFound } from "next/navigation";

import Image from "next/image";
import BackButton from "@/components/BackButton";

async function getProduct(id: string) {
  const res = await fetch(`https://fakestoreapi.com/products/${id}`);
  if (!res.ok) return null;
  return res.json();
}

export default async function ProductDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const product = await getProduct(params.id);
  if (!product) return notFound();

  return (
    <main className="max-w-3xl mx-auto px-4 py-8">
      <BackButton />
      <div className="flex flex-col md:flex-row gap-8">
        <div className="relative w-full md:w-1/2 h-80 bg-white rounded-lg flex items-center justify-center">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-contain"
          />
        </div>
        <div className="flex-1">
          <h1 className="text-2xl font-bold mb-2">{product.title}</h1>
          <div className="text-xl text-blue-600 font-semibold mb-2">
            ${product.price}
          </div>
          <div className="text-gray-500 mb-4">
            Rating: {product.rating.rate} ⭐ ({product.rating.count})
          </div>
          <p className="mb-4">{product.description}</p>
          <div className="text-sm text-gray-400">
            Category: {product.category}
          </div>
        </div>
      </div>
    </main>
  );
}
