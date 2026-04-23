"use client";

import { useRouter, usePathname } from "next/navigation";
import type { Category } from "@/types";

interface CategoryFilterProps {
  categories: Category[];
  active?: string;
}

export default function CategoryFilter({ categories, active }: CategoryFilterProps) {
  const router = useRouter();
  const pathname = usePathname();

  const setCategory = (slug?: string) => {
    if (slug) {
      router.push(`${pathname}?category=${slug}`);
    } else {
      router.push(pathname);
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => setCategory(undefined)}
        className={`px-5 py-2 text-xs tracking-widest uppercase transition-all duration-200 ${
          !active
            ? "bg-[#c9a96e] text-[#0a0a0a] font-semibold"
            : "border border-[rgba(201,169,110,0.2)] text-[#a89f96] hover:border-[#c9a96e] hover:text-[#f5f0eb]"
        }`}
      >
        All
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => setCategory(cat.slug)}
          className={`px-5 py-2 text-xs tracking-widest uppercase transition-all duration-200 ${
            active === cat.slug
              ? "bg-[#c9a96e] text-[#0a0a0a] font-semibold"
              : "border border-[rgba(201,169,110,0.2)] text-[#a89f96] hover:border-[#c9a96e] hover:text-[#f5f0eb]"
          }`}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
}
