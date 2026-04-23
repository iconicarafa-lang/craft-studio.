import { createClient } from "@/lib/supabase/server";
import AdminSidebar from "@/components/admin/AdminSidebar";
import Link from "next/link";
import { Package, Star, MessageSquare, Plus } from "lucide-react";

export default async function AdminDashboard() {
  const supabase = await createClient();

  const [
    { count: productCount },
    { count: featuredCount },
    { count: messageCount },
  ] = await Promise.all([
    supabase.from("products").select("*", { count: "exact", head: true }),
    supabase.from("products").select("*", { count: "exact", head: true }).eq("featured", true),
    supabase.from("contact_messages").select("*", { count: "exact", head: true }),
  ]);

  const stats = [
    { label: "Total Products", value: productCount || 0, icon: Package, href: "/admin/products" },
    { label: "Featured", value: featuredCount || 0, icon: Star, href: "/admin/products" },
    { label: "Messages", value: messageCount || 0, icon: MessageSquare, href: "#" },
  ];

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="font-display text-3xl text-[#f5f0eb] mb-1">Dashboard</h1>
          <p className="text-sm text-[#a89f96]">Welcome back to Craft Studio admin.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          {stats.map((stat) => (
            <Link
              key={stat.label}
              href={stat.href}
              className="border border-[rgba(201,169,110,0.12)] bg-[#111111] p-6 hover:border-[rgba(201,169,110,0.3)] transition-colors duration-300 group"
            >
              <div className="flex items-start justify-between mb-4">
                <stat.icon size={20} className="text-[#c9a96e]" />
                <span className="font-display text-4xl text-[#f5f0eb] group-hover:text-[#c9a96e] transition-colors">
                  {stat.value}
                </span>
              </div>
              <p className="text-xs tracking-widest uppercase text-[#a89f96]">{stat.label}</p>
            </Link>
          ))}
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="font-display text-xl text-[#f5f0eb] mb-4">Quick Actions</h2>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/admin/products/new"
              id="dashboard-add-product"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#c9a96e] hover:bg-[#e8d4a8] text-[#0a0a0a] text-sm font-medium tracking-wide uppercase transition-colors duration-300"
            >
              <Plus size={16} />
              Add New Product
            </Link>
            <Link
              href="/products"
              target="_blank"
              className="inline-flex items-center gap-2 px-5 py-3 border border-[rgba(201,169,110,0.2)] text-[#a89f96] hover:border-[#c9a96e] hover:text-[#f5f0eb] text-sm tracking-wide uppercase transition-colors duration-300"
            >
              View Live Site
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
