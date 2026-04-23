"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { MessageCircle, ArrowRight } from "lucide-react";

const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "905062730902";

export default function CTASection() {
  const message = encodeURIComponent(
    "Hello! I'd like to discuss a custom order with Craft Studio."
  );

  return (
    <section className="section-padding bg-[#0d0d0d] relative overflow-hidden">
      {/* Background accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(201,169,110,0.05) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Decorative diamond */}
          <div className="flex justify-center mb-8">
            <div className="w-12 h-12 border border-[#c9a96e] rotate-45 flex items-center justify-center">
              <div className="w-4 h-4 bg-[#c9a96e]" />
            </div>
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="font-display text-3xl md:text-5xl text-[#f5f0eb] mb-6 leading-tight"
          >
            Have something
            <span className="text-gold-gradient"> unique</span> in mind?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-[#a89f96] text-base md:text-lg max-w-xl mx-auto mb-12 leading-relaxed"
          >
            We specialize in custom orders. Share your idea with us and
            we&apos;ll bring it to life — with care, precision, and passion.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a
              href={`https://wa.me/${WHATSAPP}?text=${message}`}
              target="_blank"
              rel="noopener noreferrer"
              id="cta-whatsapp"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#25D366] hover:bg-[#20b956] text-white text-sm font-semibold tracking-widest uppercase transition-colors duration-300"
            >
              <MessageCircle size={18} />
              WhatsApp Us Now
            </a>
            <Link
              href="/products"
              id="cta-browse"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 border border-[rgba(201,169,110,0.3)] text-[#c9a96e] hover:border-[#c9a96e] text-sm tracking-widest uppercase transition-colors duration-300 group"
            >
              Browse Collection
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
