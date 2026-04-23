import { createClient } from "@/lib/supabase/server";
import AdminSidebar from "@/components/admin/AdminSidebar";
import Link from "next/link";
import { Plus, Pencil, Trash2, Star } from "lucide-react";
import DeleteProductButton from "./DeleteProductButton";
import FeaturedToggle from "./FeaturedToggle";

export default async function AdminProductsPage() {
  const supabase = await createClient();
  const { data: products } = await supabase
    .from("products")
    .select("*, category:categories(name), product_images(path, is_primary)")
    .order("created_at", { ascending: false });

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 p-8 overflow-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-3xl text-[#f5f0eb] mb-1">Products</h1>
            <p className="text-sm text-[#a89f96]">{products?.length || 0} products total</p>
          </div>
          <Link
            href="/admin/products/new"
            id="products-add-new"
            className="inline-flex items-center gap-2 px-5 py-3 bg-[#c9a96e] hover:bg-[#e8d4a8] text-[#0a0a0a] text-sm font-medium tracking-wide uppercase transition-colors"
          >
            <Plus size={16} />
            Add Product
          </Link>
        </div>

        <div className="border border-[rgba(201,169,110,0.12)] bg-[#111111]">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[rgba(201,169,110,0.08)]">
                <th className="text-left px-6 py-4 text-[10px] tracking-[0.2em] uppercase text-[#a89f96] font-medium">
                  Product
                </th>
                <th className="text-left px-6 py-4 text-[10px] tracking-[0.2em] uppercase text-[#a89f96] font-medium hidden md:table-cell">
                  Category
                </th>
                <th className="text-left px-6 py-4 text-[10px] tracking-[0.2em] uppercase text-[#a89f96] font-medium hidden lg:table-cell">
                  Price
                </th>
                <th className="text-left px-6 py-4 text-[10px] tracking-[0.2em] uppercase text-[#a89f96] font-medium">
                  Featured
                </th>
                <th className="text-left px-6 py-4 text-[10px] tracking-[0.2em] uppercase text-[#a89f96] font-medium">
                  Stock
                </th>
                <th className="px-6 py-4" />
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(201,169,110,0.06)]">
              {!products || products.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-16 text-[#a89f96]">
                    No products yet.{" "}
                    <Link href="/admin/products/new" className="text-[#c9a96e] hover:underline">
                      Add your first one.
                    </Link>
                  </td>
                </tr>
              ) : (
                products.map((product) => (
                  <tr key={product.id} className="hover:bg-[rgba(201,169,110,0.02)] transition-colors">
                    <td className="px-6 py-4">
                      <p className="text-[#f5f0eb] font-medium">{product.title}</p>
                      <p className="text-xs text-[#a89f96] mt-0.5">{product.slug}</p>
                    </td>
                    <td className="px-6 py-4 text-[#a89f96] hidden md:table-cell">
                      {(product as { category?: { name: string } }).category?.name || "—"}
                    </td>
                    <td className="px-6 py-4 text-[#a89f96] hidden lg:table-cell">
                      {product.price_on_request
                        ? "On request"
                        : product.price
                        ? `$${product.price}`
                        : "—"}
                    </td>
                    <td className="px-6 py-4">
                      <FeaturedToggle
                        productId={product.id}
                        featured={product.featured}
                      />
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`text-xs px-2 py-1 ${
                          product.in_stock
                            ? "bg-emerald-900/30 text-emerald-400"
                            : "bg-red-900/30 text-red-400"
                        }`}
                      >
                        {product.in_stock ? "In Stock" : "Out"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 justify-end">
                        <Link
                          href={`/admin/products/${product.id}`}
                          className="w-8 h-8 border border-[rgba(201,169,110,0.2)] flex items-center justify-center text-[#a89f96] hover:text-[#c9a96e] hover:border-[#c9a96e] transition-colors"
                        >
                          <Pencil size={13} />
                        </Link>
                        <DeleteProductButton productId={product.id} productTitle={product.title} />
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
