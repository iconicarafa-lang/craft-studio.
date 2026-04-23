"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Hammer, Layers, Clock } from "lucide-react";

const pillars = [
  {
    icon: Hammer,
    label: "Handcrafted",
    desc: "Every piece shaped by skilled hands",
  },
  {
    icon: Layers,
    label: "Premium Materials",
    desc: "Solid wood and high-grade metal only",
  },
  {
    icon: Clock,
    label: "Built to Last",
    desc: "Designed for generations, not seasons",
  },
];

export default function BrandStory() {
  return (
    <section className="section-padding bg-[#0a0a0a] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Visual side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative order-2 lg:order-1"
          >
            {/* Main graphic block */}
            <div className="relative aspect-[4/5] bg-[#141414] border border-[rgba(201,169,110,0.1)] overflow-hidden">
              {/* Decorative geometric pattern */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-48 h-48">
                  <div className="absolute inset-0 border border-[rgba(201,169,110,0.3)] rotate-0" />
                  <div className="absolute inset-4 border border-[rgba(201,169,110,0.2)] rotate-12" />
                  <div className="absolute inset-8 border border-[rgba(201,169,110,0.15)] rotate-45" />
                  <div className="absolute inset-12 bg-[rgba(201,169,110,0.08)]" />
                </div>
              </div>
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  background: "radial-gradient(ellipse at 30% 70%, rgba(201,169,110,0.15) 0%, transparent 60%)",
                }}
              />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <p className="font-display text-5xl text-[rgba(201,169,110,0.12)] leading-none select-none">
                  Since<br />2018
                </p>
              </div>
            </div>

            {/* Floating stat card */}
            <div className="absolute -bottom-6 -right-6 bg-[#c9a96e] p-6 w-40">
              <p className="font-display text-4xl font-bold text-[#0a0a0a] leading-none mb-1">500+</p>
              <p className="text-[10px] tracking-widest uppercase text-[#0a0a0a]/70 font-medium">
                Pieces crafted
              </p>
            </div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px bg-[#c9a96e]" />
              <span className="text-[10px] tracking-[0.4em] uppercase text-[#c9a96e]">
                Our Story
              </span>
            </div>

            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-[#f5f0eb] mb-6 leading-tight">
              Craft born from
              <span className="text-gold-gradient"> passion</span>,<br />
              built for eternity.
            </h2>

            <p className="text-[#a89f96] leading-relaxed mb-6">
              Every piece we create begins as an idea — a conversation about
              what a space needs, what a person loves, and what will stand the
              test of time.
            </p>
            <p className="text-[#a89f96] leading-relaxed mb-10">
              We blend traditional woodworking techniques with modern metal
              fabrication to produce pieces that are both functional and
              deeply beautiful.
            </p>

            {/* Pillars */}
            <div className="flex flex-col gap-4 mb-10">
              {pillars.map((p, i) => (
                <motion.div
                  key={p.label}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-10 h-10 border border-[rgba(201,169,110,0.2)] flex items-center justify-center shrink-0 mt-0.5">
                    <p.icon size={16} className="text-[#c9a96e]" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#f5f0eb] mb-0.5">{p.label}</p>
                    <p className="text-xs text-[#a89f96]">{p.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-sm text-[#c9a96e] hover:text-[#e8d4a8] tracking-wide uppercase transition-colors group"
            >
              Read Full Story
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
