import AdminSidebar from "@/components/admin/AdminSidebar";
import ProductForm from "@/components/admin/ProductForm";
import { getCategories } from "@/lib/actions/categories";
import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import type { Product, ProductImage } from "@/types";

interface EditProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditProductPage({ params }: EditProductPageProps) {
  const { id } = await params;
  const [supabase, categories] = await Promise.all([
    createClient(),
    getCategories(),
  ]);

  const { data } = await supabase
    .from("products")
    .select("*, product_images(*)")
    .eq("id", id)
    .single();

  if (!data) notFound();

  const product = data as Product;
  const images = (data.product_images as ProductImage[]) || [];

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 p-8 overflow-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-6 h-px bg-[#c9a96e]" />
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#c9a96e]">Admin</span>
          </div>
          <h1 className="font-display text-3xl text-[#f5f0eb]">Edit Product</h1>
          <p className="text-sm text-[#a89f96] mt-1">{product.title}</p>
        </div>
        <ProductForm
          categories={categories}
          product={product}
          existingImages={images}
          mode="edit"
        />
      </main>
    </div>
  );
}
