"use client";

import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { products } from "@/lib/data";
import ProductCard from "@/components/ProductCard";

const categoryLabels: Record<string, string> = {
  all: "All Products",
  beef: "Beef",
  chicken: "Chicken",
  lamb: "Lamb",
  boerewors: "Boerewors",
  pork: "Pork",
  specials: "Specials",
};

const sortOptions = [
  { value: "default", label: "Default" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name-asc", label: "Name: A–Z" },
];

function ProductsContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";

  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("default");

  const filtered = useMemo(() => {
    let list = [...products];
    if (activeCategory !== "all") {
      list = list.filter((p) => p.category === activeCategory);
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "name-asc") list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [activeCategory, query, sort]);

  return (
    <>
      {/* Page header */}
      <section className="pt-28 pb-12 bg-surface-DEFAULT border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="font-sans text-brand-red text-xs tracking-[0.3em] uppercase font-600 block mb-3">
              Our Range
            </span>
            <h1 className="font-serif text-4xl md:text-5xl text-brand-cream font-bold mb-3">
              {categoryLabels[activeCategory] || "All Products"}
            </h1>
            <div className="gold-line" />
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="sticky top-16 md:top-20 z-30 bg-brand-black/95 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Category tabs */}
            <div className="flex gap-1.5 overflow-x-auto scrollbar-hide pb-1 sm:pb-0 flex-1">
              {Object.entries(categoryLabels).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setActiveCategory(key)}
                  className={`flex-shrink-0 px-4 py-2 text-xs font-sans font-600 tracking-wide uppercase transition-all duration-200 cursor-pointer focus-visible:outline-offset-2 ${
                    activeCategory === key
                      ? "bg-brand-red text-brand-cream"
                      : "bg-surface-card text-brand-cream/50 hover:text-brand-cream border border-white/5 hover:border-white/15"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Search + Sort */}
            <div className="flex gap-2 flex-shrink-0">
              <div className="relative">
                <Search
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-cream/40 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  placeholder="Search..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="bg-surface-card border border-white/10 text-brand-cream placeholder-brand-cream/30 text-sm font-sans pl-9 pr-8 py-2 w-44 focus:outline-none focus:border-brand-gold/50 transition-colors duration-200"
                  aria-label="Search products"
                />
                {query && (
                  <button
                    onClick={() => setQuery("")}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-brand-cream/40 hover:text-brand-cream cursor-pointer"
                    aria-label="Clear search"
                  >
                    <X size={12} />
                  </button>
                )}
              </div>

              <div className="relative">
                <SlidersHorizontal
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-cream/40 pointer-events-none"
                  aria-hidden="true"
                />
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="bg-surface-card border border-white/10 text-brand-cream/70 text-sm font-sans pl-9 pr-4 py-2 appearance-none cursor-pointer focus:outline-none focus:border-brand-gold/50 transition-colors duration-200"
                  aria-label="Sort products"
                >
                  {sortOptions.map((o) => (
                    <option key={o.value} value={o.value} className="bg-surface-elevated">
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 md:py-16 bg-brand-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="font-serif text-brand-cream/40 text-2xl mb-3">
                No products found
              </p>
              <p className="font-sans text-brand-cream/30 text-sm mb-6">
                Try adjusting your filters or search term.
              </p>
              <button
                onClick={() => { setActiveCategory("all"); setQuery(""); }}
                className="btn-outline"
              >
                Clear Filters
              </button>
            </motion.div>
          ) : (
            <>
              <p className="font-sans text-brand-cream/30 text-sm mb-8">
                Showing {filtered.length} product{filtered.length !== 1 ? "s" : ""}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filtered.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-brand-black flex items-center justify-center">
        <div className="font-serif text-brand-cream/30 text-xl">Loading...</div>
      </div>
    }>
      <ProductsContent />
    </Suspense>
  );
}
