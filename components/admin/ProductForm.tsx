"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { createProduct, updateProduct, addProductImage, deleteProductImage } from "@/lib/actions/admin";
import { getImageUrl } from "@/lib/utils/image";
import { toast } from "sonner";
import Image from "next/image";
import { Upload, X, Loader2, Plus } from "lucide-react";
import type { Category, Product, ProductImage } from "@/types";

interface ProductFormProps {
  categories: Category[];
  product?: Product;
  existingImages?: ProductImage[];
  mode: "new" | "edit";
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "")
    .replace(/--+/g, "-");
}

export default function ProductForm({ categories, product, existingImages = [], mode }: ProductFormProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [images, setImages] = useState<ProductImage[]>(existingImages);
  const [title, setTitle] = useState(product?.title || "");
  const [slug, setSlug] = useState(product?.slug || "");
  const [priceOnRequest, setPriceOnRequest] = useState(product?.price_on_request || false);

  async function handleImageUpload(files: FileList) {
    if (!slug) {
      toast.error("Please enter a product title/slug first.");
      return;
    }
    setUploading(true);
    for (const file of Array.from(files)) {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("productSlug", slug);

      const res = await fetch("/api/upload", { method: "POST", body: fd });
      if (!res.ok) {
        toast.error(`Failed to upload ${file.name}`);
        continue;
      }
      const { path } = await res.json();
      const isPrimary = images.length === 0;

      if (mode === "edit" && product) {
        await addProductImage(product.id, path, file.name.replace(/\.[^/.]+$/, ""), isPrimary, images.length);
      }

      setImages((prev) => [
        ...prev,
        {
          id: `temp-${Date.now()}-${Math.random()}`,
          product_id: product?.id || "",
          path,
          alt: file.name,
          is_primary: isPrimary,
          sort_order: prev.length,
          created_at: new Date().toISOString(),
        },
      ]);
    }
    setUploading(false);
    toast.success("Images uploaded!");
  }

  async function handleRemoveImage(img: ProductImage) {
    if (mode === "edit" && !img.id.startsWith("temp-")) {
      await deleteProductImage(img.id);
    }
    setImages((prev) => prev.filter((i) => i.id !== img.id));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);

    let result;
    if (mode === "new") {
      result = await createProduct(formData);
      if (result.success && result.id) {
        // Add images to new product
        for (let i = 0; i < images.length; i++) {
          await addProductImage(result.id, images[i].path, images[i].alt || "", i === 0, i);
        }
      }
    } else {
      result = await updateProduct(product!.id, formData);
    }

    setLoading(false);
    if (result.success) {
      toast.success(mode === "new" ? "Product created!" : "Product updated!");
      router.push("/admin/products");
      router.refresh();
    } else {
      toast.error(result.error || "Something went wrong.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8 max-w-4xl">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column */}
        <div className="flex flex-col gap-5">
          {/* Title */}
          <div>
            <label className="block text-[10px] tracking-[0.2em] uppercase text-[#a89f96] mb-2">
              Title *
            </label>
            <input
              name="title"
              required
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (mode === "new") setSlug(slugify(e.target.value));
              }}
              placeholder="e.g. Oak Coffee Table"
              className="w-full bg-[#0d0d0d] border border-[rgba(201,169,110,0.12)] focus:border-[#c9a96e] text-[#f5f0eb] text-sm px-4 py-3 outline-none transition-colors placeholder:text-[#333]"
            />
          </div>

          {/* Slug */}
          <div>
            <label className="block text-[10px] tracking-[0.2em] uppercase text-[#a89f96] mb-2">
              Slug *
            </label>
            <input
              name="slug"
              required
              value={slug}
              onChange={(e) => setSlug(slugify(e.target.value))}
              placeholder="oak-coffee-table"
              className="w-full bg-[#0d0d0d] border border-[rgba(201,169,110,0.12)] focus:border-[#c9a96e] text-[#f5f0eb] text-sm px-4 py-3 outline-none transition-colors placeholder:text-[#333] font-mono"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-[10px] tracking-[0.2em] uppercase text-[#a89f96] mb-2">
              Category
            </label>
            <select
              name="category_id"
              defaultValue={product?.category_id || ""}
              className="w-full bg-[#0d0d0d] border border-[rgba(201,169,110,0.12)] focus:border-[#c9a96e] text-[#f5f0eb] text-sm px-4 py-3 outline-none transition-colors"
            >
              <option value="">No category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Price */}
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-[10px] tracking-[0.2em] uppercase text-[#a89f96] mb-2">
                Price ($)
              </label>
              <input
                name="price"
                type="number"
                step="0.01"
                min="0"
                disabled={priceOnRequest}
                defaultValue={product?.price || ""}
                placeholder="0.00"
                className="w-full bg-[#0d0d0d] border border-[rgba(201,169,110,0.12)] focus:border-[#c9a96e] text-[#f5f0eb] text-sm px-4 py-3 outline-none transition-colors placeholder:text-[#333] disabled:opacity-40"
              />
            </div>
            <div className="flex flex-col justify-end pb-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  name="price_on_request"
                  value="true"
                  checked={priceOnRequest}
                  onChange={(e) => setPriceOnRequest(e.target.checked)}
                  className="w-4 h-4 accent-[#c9a96e]"
                />
                <span className="text-xs text-[#a89f96]">On request</span>
              </label>
            </div>
          </div>

          {/* Materials */}
          <div>
            <label className="block text-[10px] tracking-[0.2em] uppercase text-[#a89f96] mb-2">
              Materials
            </label>
            <input
              name="materials"
              defaultValue={product?.materials || ""}
              placeholder="e.g. Solid Oak, Brushed Steel"
              className="w-full bg-[#0d0d0d] border border-[rgba(201,169,110,0.12)] focus:border-[#c9a96e] text-[#f5f0eb] text-sm px-4 py-3 outline-none transition-colors placeholder:text-[#333]"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-[10px] tracking-[0.2em] uppercase text-[#a89f96] mb-2">
              Description
            </label>
            <textarea
              name="description"
              rows={5}
              defaultValue={product?.description || ""}
              placeholder="Describe the piece..."
              className="w-full bg-[#0d0d0d] border border-[rgba(201,169,110,0.12)] focus:border-[#c9a96e] text-[#f5f0eb] text-sm px-4 py-3 outline-none transition-colors resize-none placeholder:text-[#333]"
            />
          </div>
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-5">
          {/* Images */}
          <div>
            <label className="block text-[10px] tracking-[0.2em] uppercase text-[#a89f96] mb-2">
              Images
            </label>
            <div
              className="border-2 border-dashed border-[rgba(201,169,110,0.2)] p-6 text-center cursor-pointer hover:border-[rgba(201,169,110,0.5)] transition-colors"
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                if (e.dataTransfer.files) handleImageUpload(e.dataTransfer.files);
              }}
            >
              {uploading ? (
                <Loader2 size={24} className="mx-auto text-[#c9a96e] animate-spin mb-2" />
              ) : (
                <Upload size={24} className="mx-auto text-[#a89f96] mb-2" />
              )}
              <p className="text-sm text-[#a89f96]">
                {uploading ? "Uploading..." : "Click or drag to upload images"}
              </p>
              <p className="text-xs text-[#333] mt-1">WebP, JPG, PNG</p>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => e.target.files && handleImageUpload(e.target.files)}
            />

            {/* Image previews */}
            {images.length > 0 && (
              <div className="grid grid-cols-3 gap-2 mt-3">
                {images.map((img, i) => (
                  <div key={img.id} className="relative aspect-square group">
                    <Image
                      src={getImageUrl(img.path)}
                      alt={img.alt || ""}
                      fill
                      className="object-cover"
                      sizes="120px"
                    />
                    {i === 0 && (
                      <div className="absolute top-1 left-1 bg-[#c9a96e] text-[#0a0a0a] text-[9px] px-1.5 py-0.5 font-semibold">
                        Primary
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(img)}
                      className="absolute top-1 right-1 w-6 h-6 bg-black/70 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X size={12} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Dimensions */}
          <div>
            <label className="block text-[10px] tracking-[0.2em] uppercase text-[#a89f96] mb-3">
              Dimensions (cm)
            </label>
            <div className="grid grid-cols-2 gap-3">
              {["width", "height", "depth", "weight"].map((dim) => (
                <div key={dim}>
                  <label className="block text-[9px] tracking-wide uppercase text-[#555] mb-1 capitalize">
                    {dim} {dim === "weight" ? "(kg)" : "(cm)"}
                  </label>
                  <input
                    name={dim}
                    type="number"
                    step="0.1"
                    min="0"
                    defaultValue={
                      product?.dimensions?.[dim as keyof typeof product.dimensions] || ""
                    }
                    placeholder="0"
                    className="w-full bg-[#0d0d0d] border border-[rgba(201,169,110,0.12)] focus:border-[#c9a96e] text-[#f5f0eb] text-sm px-3 py-2.5 outline-none transition-colors placeholder:text-[#333]"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Toggles */}
          <div className="flex flex-col gap-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                name="featured"
                value="true"
                defaultChecked={product?.featured || false}
                className="w-4 h-4 accent-[#c9a96e]"
              />
              <div>
                <span className="text-sm text-[#f5f0eb]">Featured Product</span>
                <p className="text-xs text-[#a89f96]">Show on homepage</p>
              </div>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                name="in_stock"
                value="true"
                defaultChecked={product?.in_stock !== false}
                className="w-4 h-4 accent-[#c9a96e]"
              />
              <div>
                <span className="text-sm text-[#f5f0eb]">In Stock</span>
                <p className="text-xs text-[#a89f96]">Available for order</p>
              </div>
            </label>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4 pt-4 border-t border-[rgba(201,169,110,0.08)]">
        <button
          type="submit"
          id="product-form-submit"
          disabled={loading}
          className="flex items-center gap-3 px-8 py-3 bg-[#c9a96e] hover:bg-[#e8d4a8] text-[#0a0a0a] text-sm font-semibold tracking-widest uppercase transition-colors disabled:opacity-50"
        >
          {loading && <Loader2 size={16} className="animate-spin" />}
          {loading ? "Saving..." : mode === "new" ? "Create Product" : "Save Changes"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="px-6 py-3 border border-[rgba(201,169,110,0.2)] text-[#a89f96] hover:text-[#f5f0eb] text-sm tracking-wide uppercase transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
