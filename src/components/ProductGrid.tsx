import Image from "next/image";
import Link from "next/link";
import { Product } from "../features/products/productsSlice";

interface ProductGridProps {
  products: Product[];
}

export default function ProductGrid({ products }: ProductGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        <Link
          key={product.id}
          href={`/product/${product.id}`}
          className="bg-white rounded-lg shadow hover:shadow-lg transition p-4 flex flex-col"
        >
          <div className="w-full h-48 mb-4 flex items-center justify-center bg-white">
            <Image
              src={product.image}
              alt={product.title}
              width={192}
              height={192}
              className="object-contain max-h-44"
            />
          </div>
          <h3 className="font-semibold text-lg text-black mb-2 line-clamp-2">
            {product.title}
          </h3>
          <div className="text-blue-600 font-bold text-xl mb-1">
            ${product.price}
          </div>
          <div className="text-sm text-gray-500">
            Rating: {product.rating.rate} ⭐
          </div>
        </Link>
      ))}
    </div>
  );
}
