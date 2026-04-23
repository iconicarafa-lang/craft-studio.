import { createClient } from "@/lib/supabase/server";
import type { Product } from "@/types";

export async function getProducts(
  options: {
    categorySlug?: string;
    limit?: number;
    offset?: number;
    featured?: boolean;
  } = {}
): Promise<{ products: Product[]; total: number }> {
  const supabase = await createClient();
  const { categorySlug, limit = 12, offset = 0, featured } = options;

  let query = supabase
    .from("products")
    .select(
      `
      *,
      category:categories(*),
      product_images(*)
    `,
      { count: "exact" }
    )
    .order("created_at", { ascending: false });

  if (categorySlug) {
    const { data: category } = await supabase
      .from("categories")
      .select("id")
      .eq("slug", categorySlug)
      .single();
    if (category) {
      query = query.eq("category_id", category.id);
    }
  }

  if (featured !== undefined) {
    query = query.eq("featured", featured);
  }

  const { data, error, count } = await query.range(offset, offset + limit - 1);

  if (error) {
    console.error("getProducts error:", error);
    return { products: [], total: 0 };
  }

  return { products: (data as Product[]) || [], total: count || 0 };
}

export async function getProductBySlug(
  slug: string
): Promise<Product | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("products")
    .select(
      `
      *,
      category:categories(*),
      product_images(*)
    `
    )
    .eq("slug", slug)
    .single();

  if (error) return null;
  return data as Product;
}

export async function getFeaturedProducts(
  limit = 3
): Promise<Product[]> {
  const { products } = await getProducts({ featured: true, limit });
  return products;
}

export async function getRelatedProducts(
  productId: string,
  categoryId: string | null,
  limit = 3
): Promise<Product[]> {
  const supabase = await createClient();

  let query = supabase
    .from("products")
    .select(
      `
      *,
      category:categories(*),
      product_images(*)
    `
    )
    .neq("id", productId)
    .limit(limit);

  if (categoryId) {
    query = query.eq("category_id", categoryId);
  }

  const { data } = await query;
  return (data as Product[]) || [];
}
