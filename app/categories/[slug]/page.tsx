import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCategoryBySlug } from "@/lib/actions/categories";
import { getProducts } from "@/lib/actions/products";
import ProductGrid from "@/components/products/ProductGrid";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) return { title: "Category Not Found" };
  return {
    title: category.name,
    description: category.description || `Browse our ${category.name} collection.`,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const [category, { products }] = await Promise.all([
    getCategoryBySlug(slug),
    getProducts({ categorySlug: slug, limit: 50 }),
  ]);

  if (!category) notFound();

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-28 pb-24">
      {/* Category Hero */}
      <div className="bg-[#0d0d0d] border-b border-[rgba(201,169,110,0.08)] mb-16 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-[#c9a96e]" />
            <span className="text-[10px] tracking-[0.4em] uppercase text-[#c9a96e]">Category</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl text-[#f5f0eb] mb-4">
            {category.name}
          </h1>
          {category.description && (
            <p className="text-[#a89f96] max-w-xl">{category.description}</p>
          )}
          <p className="text-[#a89f96] text-sm mt-3">
            {products.length} piece{products.length !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      {/* Products */}
      <div className="max-w-7xl mx-auto px-6">
        <ProductGrid products={products} emptyMessage={`No products in ${category.name} yet.`} />
      </div>
    </div>
  );
}
