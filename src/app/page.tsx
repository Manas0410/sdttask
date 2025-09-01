"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import useSWR from "swr";

import SlickCarousel from "../components/SlickCarousel";
import CategoryTabs from "../components/CategoryTabs";
import ProductGrid from "../components/ProductGrid";
import FiltersSort from "../components/FiltersSort";
import { swrFetcher } from "../utils/swrFetcher";

export default function HomePage() {
  const { data: categories = [], isLoading: loadingCategories } = useSWR<
    string[]
  >("https://fakestoreapi.com/products/categories", swrFetcher);
  const [activeCategory, setActiveCategory] = useState("");
  const [filters, setFilters] = useState({
    priceRange: [0, 1000] as [number, number],
    rating: 0,
  });
  const [sort, setSort] = useState("");
  const { data: products = [], isLoading: loadingProducts } = useSWR(
    activeCategory
      ? `https://fakestoreapi.com/products/category/${activeCategory}`
      : "https://fakestoreapi.com/products",
    swrFetcher
  );

  // Infinite scroll state
  const [visibleCount, setVisibleCount] = useState(8);
  const loaderRef = useRef<HTMLDivElement | null>(null);

  // Reset visibleCount when category or filters change
  useEffect(() => {
    setVisibleCount(8);
  }, [activeCategory, filters, sort]);

  // Intersection Observer to load more
  const handleObserver = useCallback((entries: IntersectionObserverEntry[]) => {
    const target = entries[0];
    if (target.isIntersecting) {
      setVisibleCount((prev) => prev + 8);
    }
  }, []);

  useEffect(() => {
    const option = {
      root: null,
      rootMargin: "20px",
      threshold: 1.0,
    };
    const observer = new window.IntersectionObserver(handleObserver, option);
    if (loaderRef.current) observer.observe(loaderRef.current);
    return () => {
      if (loaderRef.current) observer.unobserve(loaderRef.current);
    };
  }, [handleObserver]);

  useEffect(() => {
    if (categories.length && !activeCategory) setActiveCategory(categories[0]);
  }, [categories, activeCategory]);

  // Placeholder carousel images
  const carouselImages = [
    "/file.svg",
    "/globe.svg",
    "/next.svg",
    "/vercel.svg",
    "/window.svg",
  ];

  // Filtering and sorting logic (client-side)
  const filteredProducts = products
    .filter(
      (p: any) =>
        p.price >= filters.priceRange[0] &&
        p.price <= filters.priceRange[1] &&
        p.rating.rate >= filters.rating
    )
    .sort((a: any, b: any) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      return 0;
    });
  const visibleProducts = filteredProducts.slice(0, visibleCount);

  return (
    <main className="max-w-7xl mx-auto px-4 py-6">
      <SlickCarousel />
      <div className="mt-6">
        <CategoryTabs
          categories={categories}
          active={activeCategory}
          onSelect={setActiveCategory}
        />
      </div>
      <FiltersSort onFilter={setFilters} onSort={setSort} />
      <div className="mt-8">
        {loadingProducts ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="bg-gray-100 animate-pulse h-64 rounded-lg"
              />
            ))}
          </div>
        ) : (
          <>
            <ProductGrid products={visibleProducts} />
            <div ref={loaderRef} />
            {visibleCount < filteredProducts.length && (
              <div className="text-center py-4 text-gray-500">
                Loading more...
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
