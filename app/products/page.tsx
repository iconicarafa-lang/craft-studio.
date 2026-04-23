import type { Metadata } from "next";
import { Suspense } from "react";
import ProductGrid from "@/components/products/ProductGrid";
import { getProducts } from "@/lib/actions/products";
import { getCategories } from "@/lib/actions/categories";
import CategoryFilter from "./CategoryFilter";

interface ProductsPageProps {
  searchParams: Promise<{ category?: string; page?: string }>;
}

export const metadata: Metadata = {
  title: "All Products",
  description: "Browse our full collection of handcrafted wood and metal pieces.",
};

const PAGE_SIZE = 12;

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const categorySlug = params.category;
  const page = Number(params.page || 1);
  const offset = (page - 1) * PAGE_SIZE;

  const [{ products, total }, categories] = await Promise.all([
    getProducts({ categorySlug, limit: PAGE_SIZE, offset }),
    getCategories(),
  ]);

  const totalPages = Math.ceil(total / PAGE_SIZE);

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-[#c9a96e]" />
            <span className="text-[10px] tracking-[0.4em] uppercase text-[#c9a96e]">
              {categorySlug
                ? categories.find((c) => c.slug === categorySlug)?.name || "Category"
                : "All Products"}
            </span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl text-[#f5f0eb]">
            {categorySlug
              ? categories.find((c) => c.slug === categorySlug)?.name || "Products"
              : "Our Collection"}
          </h1>
          <p className="text-[#a89f96] mt-3 text-sm">
            {total} piece{total !== 1 ? "s" : ""} crafted with care
          </p>
        </div>

        {/* Category Filter */}
        <Suspense>
          <CategoryFilter categories={categories} active={categorySlug} />
        </Suspense>

        {/* Product Grid */}
        <div className="mt-12">
          <ProductGrid products={products} />
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-16 flex items-center justify-center gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <a
                key={p}
                href={`/products?${categorySlug ? `category=${categorySlug}&` : ""}page=${p}`}
                className={`w-10 h-10 flex items-center justify-center text-sm transition-all duration-200 ${
                  p === page
                    ? "bg-[#c9a96e] text-[#0a0a0a] font-semibold"
                    : "border border-[rgba(201,169,110,0.2)] text-[#a89f96] hover:border-[#c9a96e] hover:text-[#f5f0eb]"
                }`}
              >
                {p}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
