"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import type { ProductDimensions } from "@/types";

// ─── AUTH ────────────────────────────────────────────────────────
export async function adminLogin(formData: FormData): Promise<{
  success: boolean;
  error?: string;
}> {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { success: false, error: error.message };
  return { success: true };
}

export async function adminLogout(): Promise<void> {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath("/admin");
}

// ─── PRODUCTS ────────────────────────────────────────────────────
export async function createProduct(formData: FormData): Promise<{
  success: boolean;
  error?: string;
  id?: string;
}> {
  const admin = await createClient();

  const dimensions: ProductDimensions = {};
  const width = formData.get("width");
  const height = formData.get("height");
  const depth = formData.get("depth");
  const weight = formData.get("weight");

  if (width) dimensions.width = Number(width);
  if (height) dimensions.height = Number(height);
  if (depth) dimensions.depth = Number(depth);
  if (weight) dimensions.weight = Number(weight);
  if (Object.keys(dimensions).length > 0) dimensions.unit = "cm";

  const { data, error } = await admin.from("products").insert({
    title: formData.get("title") as string,
    slug: formData.get("slug") as string,
    description: formData.get("description") as string,
    category_id: (formData.get("category_id") as string) || null,
    price: formData.get("price") ? Number(formData.get("price")) : null,
    price_on_request: formData.get("price_on_request") === "true",
    featured: formData.get("featured") === "true",
    in_stock: formData.get("in_stock") !== "false",
    dimensions: Object.keys(dimensions).length > 0 ? dimensions : null,
    materials: (formData.get("materials") as string) || null,
  }).select().single();

  if (error) return { success: false, error: error.message };
  revalidatePath("/products");
  revalidatePath("/");
  return { success: true, id: data.id };
}

export async function updateProduct(
  id: string,
  formData: FormData
): Promise<{ success: boolean; error?: string }> {
  const admin = await createClient();

  const dimensions: ProductDimensions = {};
  const width = formData.get("width");
  const height = formData.get("height");
  const depth = formData.get("depth");
  const weight = formData.get("weight");

  if (width) dimensions.width = Number(width);
  if (height) dimensions.height = Number(height);
  if (depth) dimensions.depth = Number(depth);
  if (weight) dimensions.weight = Number(weight);
  if (Object.keys(dimensions).length > 0) dimensions.unit = "cm";

  const { error } = await admin
    .from("products")
    .update({
      title: formData.get("title") as string,
      slug: formData.get("slug") as string,
      description: formData.get("description") as string,
      category_id: (formData.get("category_id") as string) || null,
      price: formData.get("price") ? Number(formData.get("price")) : null,
      price_on_request: formData.get("price_on_request") === "true",
      featured: formData.get("featured") === "true",
      in_stock: formData.get("in_stock") !== "false",
      dimensions: Object.keys(dimensions).length > 0 ? dimensions : null,
      materials: (formData.get("materials") as string) || null,
    })
    .eq("id", id);

  if (error) return { success: false, error: error.message };
  revalidatePath("/products");
  revalidatePath("/admin/products");
  revalidatePath("/");
  return { success: true };
}

export async function deleteProduct(
  id: string
): Promise<{ success: boolean; error?: string }> {
  const admin = await createClient();
  const { error } = await admin.from("products").delete().eq("id", id);
  if (error) return { success: false, error: error.message };
  revalidatePath("/products");
  revalidatePath("/admin/products");
  return { success: true };
}

export async function setProductFeatured(
  id: string,
  featured: boolean
): Promise<{ success: boolean; error?: string }> {
  const admin = await createClient();
  const { error } = await admin
    .from("products")
    .update({ featured })
    .eq("id", id);
  if (error) return { success: false, error: error.message };
  revalidatePath("/admin/products");
  revalidatePath("/");
  return { success: true };
}

export async function addProductImage(
  productId: string,
  path: string,
  alt: string,
  isPrimary: boolean,
  sortOrder: number
): Promise<{ success: boolean; error?: string }> {
  const admin = await createClient();
  const { error } = await admin.from("product_images").insert({
    product_id: productId,
    path,
    alt,
    is_primary: isPrimary,
    sort_order: sortOrder,
  });
  if (error) return { success: false, error: error.message };
  return { success: true };
}

export async function deleteProductImage(
  imageId: string
): Promise<{ success: boolean; error?: string }> {
  const admin = await createClient();
  const { error } = await admin
    .from("product_images")
    .delete()
    .eq("id", imageId);
  if (error) return { success: false, error: error.message };
  return { success: true };
}

// ─── CATEGORIES ──────────────────────────────────────────────────
export async function createCategory(formData: FormData): Promise<{
  success: boolean;
  error?: string;
}> {
  const admin = await createClient();
  const { error } = await admin.from("categories").insert({
    name: formData.get("name") as string,
    slug: formData.get("slug") as string,
    description: (formData.get("description") as string) || null,
  });
  if (error) return { success: false, error: error.message };
  revalidatePath("/admin");
  return { success: true };
}

export async function deleteCategory(
  id: string
): Promise<{ success: boolean; error?: string }> {
  const admin = await createClient();
  const { error } = await admin.from("categories").delete().eq("id", id);
  if (error) return { success: false, error: error.message };
  revalidatePath("/admin");
  return { success: true };
}
