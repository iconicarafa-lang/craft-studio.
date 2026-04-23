"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Category } from "@/types";

interface CategoriesSectionProps {
  categories: Category[];
}

const categoryEmojis: Record<string, string> = {
  wood: "🪵",
  metal: "⚙️",
  furniture: "🪑",
  decor: "🏺",
};

const categoryColors: string[] = [
  "from-[#8b6914]/20 to-transparent",
  "from-[#5a5a5a]/20 to-transparent",
  "from-[#6b4c2a]/20 to-transparent",
  "from-[#3d3d3d]/20 to-transparent",
];

export default function CategoriesSection({ categories }: CategoriesSectionProps) {
  if (categories.length === 0) return null;

  return (
    <section className="section-padding bg-[#0d0d0d]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-4"
          >
            <div className="w-8 h-px bg-[#c9a96e]" />
            <span className="text-[10px] tracking-[0.4em] uppercase text-[#c9a96e]">
              Shop by Category
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl md:text-4xl text-[#f5f0eb]"
          >
            Explore Our Craft
          </motion.h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="h-full"
            >
              <Link
                href={`/categories/${cat.slug}`}
                className="group relative flex flex-col h-full border border-[rgba(201,169,110,0.1)] bg-[#111111] p-8 hover:border-[rgba(201,169,110,0.4)] transition-all duration-500 overflow-hidden"
              >
                {/* Gradient background */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${categoryColors[i % categoryColors.length]} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                <div className="relative z-10 flex flex-col flex-1 h-full">
                  <span className="text-4xl mb-5 block">
                    {categoryEmojis[cat.slug] || "✦"}
                  </span>
                  <h3 className="font-display text-xl text-[#f5f0eb] mb-2 group-hover:text-[#c9a96e] transition-colors duration-300">
                    {cat.name}
                  </h3>
                  {cat.description && (
                    <p className="text-xs text-[#a89f96] leading-relaxed mb-4 line-clamp-2">
                      {cat.description}
                    </p>
                  )}
                  <div className="mt-auto pt-4 flex items-center gap-2 text-[#c9a96e] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-xs tracking-widest uppercase">Browse</span>
                    <ArrowUpRight size={13} />
                  </div>
                </div>

                {/* Corner accent */}
                <div className="absolute bottom-0 right-0 w-12 h-12 border-t border-l border-[rgba(201,169,110,0.15)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
