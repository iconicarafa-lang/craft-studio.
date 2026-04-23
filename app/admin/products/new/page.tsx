import AdminSidebar from "@/components/admin/AdminSidebar";
import ProductForm from "@/components/admin/ProductForm";
import { getCategories } from "@/lib/actions/categories";

export default async function NewProductPage() {
  const categories = await getCategories();

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 p-8 overflow-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-6 h-px bg-[#c9a96e]" />
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#c9a96e]">Admin</span>
          </div>
          <h1 className="font-display text-3xl text-[#f5f0eb]">Add New Product</h1>
        </div>
        <ProductForm categories={categories} mode="new" />
      </main>
    </div>
  );
}
