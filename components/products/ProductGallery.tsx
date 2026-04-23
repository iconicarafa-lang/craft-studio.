"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { getImageUrl } from "@/lib/utils/image";
import type { ProductImage } from "@/types";

interface ProductGalleryProps {
  images: ProductImage[];
  productTitle: string;
}

export default function ProductGallery({
  images,
  productTitle,
}: ProductGalleryProps) {
  const sortedImages = [...images].sort((a, b) => {
    if (a.is_primary && !b.is_primary) return -1;
    if (!a.is_primary && b.is_primary) return 1;
    return a.sort_order - b.sort_order;
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activeImage = sortedImages[activeIndex];

  const prev = () =>
    setActiveIndex((i) => (i - 1 + sortedImages.length) % sortedImages.length);
  const next = () =>
    setActiveIndex((i) => (i + 1) % sortedImages.length);

  if (sortedImages.length === 0) {
    return (
      <div className="aspect-square bg-[#141414] flex items-center justify-center">
        <div className="text-[#a89f96] text-center">
          <div className="w-16 h-16 border border-[rgba(201,169,110,0.2)] rotate-45 mx-auto mb-4" />
          <p className="text-sm tracking-widest uppercase">No images</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-col gap-4">
        {/* Main Image */}
        <div
          className="relative aspect-square overflow-hidden bg-[#141414] cursor-zoom-in group"
          onClick={() => setLightboxOpen(true)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0"
            >
              <Image
                src={getImageUrl(activeImage.path)}
                alt={activeImage.alt || productTitle}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </motion.div>
          </AnimatePresence>

          {/* Zoom hint */}
          <div className="absolute top-4 right-4 w-9 h-9 glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <ZoomIn size={16} className="text-[#c9a96e]" />
          </div>

          {/* Navigation arrows */}
          {sortedImages.length > 1 && (
            <>
              <button
                onClick={(e) => { e.stopPropagation(); prev(); }}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:border-[#c9a96e]"
                aria-label="Previous image"
              >
                <ChevronLeft size={18} className="text-[#f5f0eb]" />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); next(); }}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:border-[#c9a96e]"
                aria-label="Next image"
              >
                <ChevronRight size={18} className="text-[#f5f0eb]" />
              </button>
            </>
          )}

          {/* Counter */}
          {sortedImages.length > 1 && (
            <div className="absolute bottom-4 right-4 glass px-3 py-1 text-xs text-[#a89f96]">
              {activeIndex + 1} / {sortedImages.length}
            </div>
          )}
        </div>

        {/* Thumbnails */}
        {sortedImages.length > 1 && (
          <div className="flex gap-3 overflow-x-auto pb-1">
            {sortedImages.map((img, i) => (
              <button
                key={img.id}
                onClick={() => setActiveIndex(i)}
                className={`relative aspect-square w-20 shrink-0 overflow-hidden transition-all duration-200 ${
                  i === activeIndex
                    ? "ring-1 ring-[#c9a96e] opacity-100"
                    : "opacity-50 hover:opacity-80"
                }`}
              >
                <Image
                  src={getImageUrl(img.path)}
                  alt={img.alt || `${productTitle} ${i + 1}`}
                  fill
                  className="object-cover"
                  sizes="80px"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
            onClick={() => setLightboxOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-4xl w-full aspect-square"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={getImageUrl(activeImage.path)}
                alt={activeImage.alt || productTitle}
                fill
                className="object-contain"
                sizes="100vw"
              />
            </motion.div>
            {sortedImages.length > 1 && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); prev(); }}
                  className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 border border-[rgba(201,169,110,0.3)] flex items-center justify-center text-[#f5f0eb] hover:border-[#c9a96e] transition-colors"
                >
                  <ChevronLeft size={22} />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); next(); }}
                  className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 border border-[rgba(201,169,110,0.3)] flex items-center justify-center text-[#f5f0eb] hover:border-[#c9a96e] transition-colors"
                >
                  <ChevronRight size={22} />
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
