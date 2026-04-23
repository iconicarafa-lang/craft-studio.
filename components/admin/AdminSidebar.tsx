"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package, LogOut, Plus } from "lucide-react";
import { adminLogout } from "@/lib/actions/admin";

const links = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/products", label: "Products", icon: Package, exact: false },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  const isActive = (href: string, exact: boolean) =>
    exact ? pathname === href : pathname.startsWith(href);

  return (
    <aside className="w-60 shrink-0 bg-[#0d0d0d] border-r border-[rgba(201,169,110,0.08)] min-h-screen flex flex-col">
      {/* Brand */}
      <div className="px-6 py-6 border-b border-[rgba(201,169,110,0.08)]">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 border border-[#c9a96e] rotate-45 flex items-center justify-center">
            <div className="w-2 h-2 bg-[#c9a96e]" />
          </div>
          <span className="font-display text-base text-[#f5f0eb]">
            Craft <span className="text-[#c9a96e]">Studio</span>
          </span>
        </div>
        <p className="text-[9px] tracking-[0.2em] uppercase text-[#a89f96] mt-1.5 pl-10">
          Admin Panel
        </p>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 flex flex-col gap-1">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`flex items-center gap-3 px-4 py-3 text-sm transition-all duration-200 ${
              isActive(link.href, link.exact)
                ? "bg-[rgba(201,169,110,0.1)] text-[#c9a96e] border-l-2 border-[#c9a96e]"
                : "text-[#a89f96] hover:text-[#f5f0eb] hover:bg-[rgba(255,255,255,0.03)] border-l-2 border-transparent"
            }`}
          >
            <link.icon size={16} />
            {link.label}
          </Link>
        ))}

        <div className="mt-2 pt-2 border-t border-[rgba(201,169,110,0.08)]">
          <Link
            href="/admin/products/new"
            id="sidebar-add-product"
            className="flex items-center gap-3 px-4 py-3 text-sm text-[#0a0a0a] bg-[#c9a96e] hover:bg-[#e8d4a8] transition-colors duration-200"
          >
            <Plus size={16} />
            Add Product
          </Link>
        </div>
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-[rgba(201,169,110,0.08)]">
        <form action={adminLogout}>
          <button
            type="submit"
            id="admin-logout"
            className="flex items-center gap-3 px-4 py-3 text-sm text-[#a89f96] hover:text-red-400 transition-colors w-full"
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </form>
      </div>
    </aside>
  );
}
