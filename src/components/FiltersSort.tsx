import { useState } from "react";

interface FiltersSortProps {
  onFilter: (filters: { priceRange: [number, number]; rating: number }) => void;
  onSort: (sort: string) => void;
}

export default function FiltersSort({ onFilter, onSort }: FiltersSortProps) {
  const [price, setPrice] = useState<[number, number]>([0, 1000]);
  const [rating, setRating] = useState(0);
  const [sort, setSort] = useState("");

  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-6">
      <div className="flex items-center gap-2">
        <span>Price:</span>
        <input
          type="number"
          value={price[0]}
          min={0}
          max={price[1]}
          onChange={(e) => setPrice([+e.target.value, price[1]])}
          className="w-16 border rounded px-1"
        />
        <span>-</span>
        <input
          type="number"
          value={price[1]}
          min={price[0]}
          max={1000}
          onChange={(e) => setPrice([price[0], +e.target.value])}
          className="w-16 border rounded px-1"
        />
      </div>
      <div className="flex items-center gap-2">
        <span>Rating:</span>
        <input
          type="number"
          value={rating}
          min={0}
          max={5}
          step={0.1}
          onChange={(e) => setRating(+e.target.value)}
          className="w-16 border rounded px-1"
        />
      </div>
      <div className="flex items-center gap-2">
        <span>Sort:</span>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="border rounded px-2 py-1"
        >
          <option value="">Default</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="newest">Newest</option>
        </select>
      </div>
      <button
        className="bg-blue-600 text-white px-4 py-2 rounded"
        onClick={() => {
          onFilter({ priceRange: price, rating });
          onSort(sort);
        }}
      >
        Apply
      </button>
    </div>
  );
}
