import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import ProductGallery from "@/components/products/ProductGallery";
import ProductSpecs from "@/components/products/ProductSpecs";
import WhatsAppCTA from "@/components/products/WhatsAppCTA";
import ProductGrid from "@/components/products/ProductGrid";
import { getProductBySlug, getRelatedProducts } from "@/lib/actions/products";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };

  return {
    title: product.title,
    description: product.description || `Handcrafted ${product.title} by Craft Studio.`,
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const related = await getRelatedProducts(product.id, product.category_id, 3);
  const images = product.product_images || [];

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-[#a89f96] mb-12">
          <Link href="/" className="hover:text-[#c9a96e] transition-colors">Home</Link>
          <ChevronRight size={12} />
          <Link href="/products" className="hover:text-[#c9a96e] transition-colors">Products</Link>
          {product.category && (
            <>
              <ChevronRight size={12} />
              <Link
                href={`/categories/${product.category.slug}`}
                className="hover:text-[#c9a96e] transition-colors"
              >
                {product.category.name}
              </Link>
            </>
          )}
          <ChevronRight size={12} />
          <span className="text-[#f5f0eb]">{product.title}</span>
        </nav>

        {/* Main Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Gallery */}
          <div>
            <ProductGallery images={images} productTitle={product.title} />
          </div>

          {/* Info */}
          <div className="flex flex-col gap-6">
            {product.category && (
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#c9a96e]">
                {product.category.name}
              </span>
            )}

            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl text-[#f5f0eb] leading-tight">
              {product.title}
            </h1>

            {/* Price */}
            {product.price_on_request ? (
              <div className="flex items-center gap-3">
                <span className="text-[#a89f96] text-sm">Price on request</span>
                <div className="w-1 h-1 rounded-full bg-[#c9a96e]" />
                <span className={`text-xs tracking-widest uppercase ${product.in_stock ? "text-emerald-400" : "text-red-400"}`}>
                  {product.in_stock ? "In Stock" : "Out of Stock"}
                </span>
              </div>
            ) : product.price ? (
              <div className="flex items-center gap-3">
                <span className="font-display text-2xl text-[#c9a96e]">
                  ${product.price.toLocaleString()}
                </span>
                <div className="w-1 h-1 rounded-full bg-[#c9a96e]" />
                <span className={`text-xs tracking-widest uppercase ${product.in_stock ? "text-emerald-400" : "text-red-400"}`}>
                  {product.in_stock ? "In Stock" : "Out of Stock"}
                </span>
              </div>
            ) : null}

            {/* Description */}
            {product.description && (
              <div className="border-t border-[rgba(201,169,110,0.08)] pt-6">
                <p className="text-[#a89f96] leading-relaxed text-sm">
                  {product.description}
                </p>
              </div>
            )}

            {/* Specs */}
            <ProductSpecs
              dimensions={product.dimensions}
              materials={product.materials}
              inStock={product.in_stock}
            />

            {/* WhatsApp CTA */}
            <WhatsAppCTA productTitle={product.title} />
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-24">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-[#c9a96e]" />
              <span className="text-[10px] tracking-[0.4em] uppercase text-[#c9a96e]">
                You may also like
              </span>
            </div>
            <h2 className="font-display text-2xl text-[#f5f0eb] mb-10">
              Related Pieces
            </h2>
            <ProductGrid products={related} />
          </div>
        )}
      </div>
    </div>
  );
}
