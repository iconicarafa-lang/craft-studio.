"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Star } from "lucide-react";
import { getImageUrl } from "@/lib/utils/image";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const primaryImage = product.product_images?.find((img) => img.is_primary);
  const fallbackImage = product.product_images?.[0];
  const image = primaryImage || fallbackImage;
  const imageUrl = image ? getImageUrl(image.path) : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
    >
      <Link href={`/products/${product.slug}`} className="group block">
        {/* Image */}
        <div className="relative aspect-[4/5] overflow-hidden bg-[#141414] mb-4">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={image?.alt || product.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-[#a89f96] text-center p-4">
                <div className="w-12 h-12 border border-[rgba(201,169,110,0.2)] rotate-45 mx-auto mb-3 flex items-center justify-center">
                  <div className="w-4 h-4 bg-[rgba(201,169,110,0.2)]" />
                </div>
                <p className="text-xs tracking-widest uppercase">No Image</p>
              </div>
            </div>
          )}

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[rgba(10,10,10,0.8)] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Arrow */}
          <div className="absolute top-4 right-4 w-9 h-9 bg-[#c9a96e] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
            <ArrowUpRight size={16} className="text-[#0a0a0a]" />
          </div>

          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {product.featured && (
              <span className="flex items-center gap-1 bg-[#c9a96e] text-[#0a0a0a] text-[10px] font-semibold tracking-widest uppercase px-2 py-1">
                <Star size={9} fill="currentColor" />
                Featured
              </span>
            )}
            {!product.in_stock && (
              <span className="bg-[rgba(10,10,10,0.8)] border border-[rgba(255,255,255,0.1)] text-[#a89f96] text-[10px] tracking-widest uppercase px-2 py-1">
                Out of Stock
              </span>
            )}
          </div>
        </div>

        {/* Info */}
        <div className="px-1">
          {product.category && (
            <p className="text-[10px] tracking-[0.2em] uppercase text-[#c9a96e] mb-1.5">
              {product.category.name}
            </p>
          )}
          <h3 className="font-display text-[#f5f0eb] text-lg leading-tight mb-2 group-hover:text-[#c9a96e] transition-colors duration-300">
            {product.title}
          </h3>
          {product.price_on_request ? (
            <p className="text-sm text-[#a89f96] tracking-wide">
              Price on request
            </p>
          ) : product.price ? (
            <p className="text-sm text-[#c9a96e] font-medium">
              ${product.price.toLocaleString()}
            </p>
          ) : null}
        </div>
      </Link>
    </motion.div>
  );
}
