import type { Metadata } from "next";
import { Hammer, Layers, Clock, Heart, Award, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Craft Studio — our story, materials, and passion for handcrafted wood and metal.",
};

const values = [
  {
    icon: Hammer,
    title: "Pure Craftsmanship",
    desc: "Every joint, every weld, every finish is done with intention. We take no shortcuts.",
  },
  {
    icon: Layers,
    title: "Premium Materials",
    desc: "Only solid wood and high-grade metal. No MDF, no composites, no compromises.",
  },
  {
    icon: Clock,
    title: "Built to Last",
    desc: "Our pieces are designed to be passed down. We build for decades, not trends.",
  },
  {
    icon: Heart,
    title: "Made with Passion",
    desc: "Craft is not just our name — it's our obsession. Every piece carries our signature.",
  },
  {
    icon: Award,
    title: "Quality Guaranteed",
    desc: "If it leaves our workshop, it meets our standards. No exceptions.",
  },
  {
    icon: Users,
    title: "Custom First",
    desc: "We love custom orders. Your vision, our execution — always collaborative.",
  },
];

const process = [
  { step: "01", title: "Your Vision", desc: "We start with a conversation. Tell us what you need, what you love, and what your space demands." },
  { step: "02", title: "Design", desc: "We sketch, refine, and present a design. Dimensions, materials, finish — all tailored to you." },
  { step: "03", title: "Crafting", desc: "Our artisans get to work. Each piece is hand-built in our workshop with care and precision." },
  { step: "04", title: "Delivery", desc: "We deliver, install if needed, and make sure you love it. Your satisfaction is our finish line." },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Hero */}
      <div className="pt-28 pb-20 bg-[#0d0d0d] border-b border-[rgba(201,169,110,0.08)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-[#c9a96e]" />
            <span className="text-[10px] tracking-[0.4em] uppercase text-[#c9a96e]">Our Story</span>
          </div>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl text-[#f5f0eb] max-w-2xl leading-tight mb-6">
            Passion in
            <span className="block" style={{ WebkitTextStroke: "1px #c9a96e", color: "transparent" }}>
              every grain.
            </span>
          </h1>
          <p className="text-[#a89f96] text-base md:text-lg max-w-xl leading-relaxed">
            Craft Studio began as a small workshop with one mission: to prove that handcrafted
            objects are worth waiting for. That mission hasn&apos;t changed.
          </p>
        </div>
      </div>

      {/* Story Section */}
      <div className="section-padding">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-[#f5f0eb] mb-6">
                Where it all started
              </h2>
              <div className="space-y-4 text-[#a89f96] leading-relaxed">
                <p>
                  It started in a garage. One craftsman, one set of tools, and an obsession
                  with making things that last. The early pieces were given to family and friends.
                  Word spread. Orders came in.
                </p>
                <p>
                  Today, Craft Studio is a full workshop dedicated to custom wood and metal
                  creations. We&apos;ve grown, but the philosophy hasn&apos;t changed: every
                  piece is personal, and every piece is permanent.
                </p>
                <p>
                  We work with clients who appreciate the difference between mass-produced
                  and made-for-you. If you&apos;re here, you probably do too.
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { num: "500+", label: "Pieces Created" },
                { num: "8+", label: "Years of Craft" },
                { num: "100%", label: "Custom Work" },
                { num: "0", label: "Compromises" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="border border-[rgba(201,169,110,0.12)] bg-[#111111] p-8"
                >
                  <p className="font-display text-4xl text-[#c9a96e] mb-2">{stat.num}</p>
                  <p className="text-xs tracking-widest uppercase text-[#a89f96]">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="section-padding bg-[#0d0d0d]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-[#c9a96e]" />
            <span className="text-[10px] tracking-[0.4em] uppercase text-[#c9a96e]">What we stand for</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl text-[#f5f0eb] mb-14">Our Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v) => (
              <div
                key={v.title}
                className="border border-[rgba(201,169,110,0.1)] bg-[#111111] p-8 hover:border-[rgba(201,169,110,0.3)] transition-colors duration-300 group"
              >
                <div className="w-11 h-11 border border-[rgba(201,169,110,0.2)] flex items-center justify-center mb-5 group-hover:border-[#c9a96e] transition-colors">
                  <v.icon size={18} className="text-[#c9a96e]" />
                </div>
                <h3 className="font-display text-lg text-[#f5f0eb] mb-3">{v.title}</h3>
                <p className="text-sm text-[#a89f96] leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Process */}
      <div className="section-padding">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-[#c9a96e]" />
            <span className="text-[10px] tracking-[0.4em] uppercase text-[#c9a96e]">How we work</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl text-[#f5f0eb] mb-14">Our Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((p, i) => (
              <div key={p.step} className="relative">
                {i < process.length - 1 && (
                  <div className="hidden lg:block absolute top-6 left-full w-full h-px bg-gradient-to-r from-[rgba(201,169,110,0.3)] to-transparent z-0" />
                )}
                <div className="relative z-10">
                  <span className="font-display text-5xl text-[rgba(201,169,110,0.15)] leading-none block mb-4">
                    {p.step}
                  </span>
                  <h3 className="font-display text-lg text-[#f5f0eb] mb-3">{p.title}</h3>
                  <p className="text-sm text-[#a89f96] leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
