import Link from "next/link";
import { MessageCircle } from "lucide-react";

const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "905062730902";

const footerLinks = {
  explore: [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
    { href: "/about", label: "Our Story" },
    { href: "/contact", label: "Contact" },
  ],
  categories: [
    { href: "/categories/wood", label: "Wood Pieces" },
    { href: "/categories/metal", label: "Metal Works" },
    { href: "/categories/furniture", label: "Furniture" },
    { href: "/categories/decor", label: "Decor" },
  ],
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0d0d0d] border-t border-[rgba(201,169,110,0.1)]">
      {/* CTA Band */}
      <div className="bg-[#141414] border-b border-[rgba(201,169,110,0.08)]">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl md:text-3xl text-[#f5f0eb] mb-2">
              Have a custom order in mind?
            </h3>
            <p className="text-[#a89f96] text-sm">
              Tell us your vision — we&apos;ll craft it to perfection.
            </p>
          </div>
          <a
            href={`https://wa.me/${WHATSAPP}?text=Hello! I'd like to inquire about a custom order.`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-8 py-3 bg-[#25D366] text-white text-sm font-medium tracking-widest uppercase hover:bg-[#20b956] transition-colors duration-300 shrink-0"
          >
            <MessageCircle size={18} />
            WhatsApp Us
          </a>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-5 group w-fit">
              <div className="w-7 h-7 border border-[#c9a96e] rotate-45 flex items-center justify-center">
                <div className="w-2.5 h-2.5 bg-[#c9a96e]" />
              </div>
              <span className="font-display text-xl text-[#f5f0eb]">
                Craft <span className="text-[#c9a96e]">Studio</span>
              </span>
            </Link>
            <p className="text-[#a89f96] text-sm leading-relaxed max-w-xs mb-6">
              Handcrafted wood and metal pieces built to last. Every product
              tells a story of craftsmanship, passion, and timeless design.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                aria-label="Instagram"
                className="w-9 h-9 border border-[rgba(201,169,110,0.2)] flex items-center justify-center text-[#a89f96] hover:text-[#c9a96e] hover:border-[#c9a96e] transition-all duration-300"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="w-9 h-9 border border-[rgba(201,169,110,0.2)] flex items-center justify-center text-[#a89f96] hover:text-[#c9a96e] hover:border-[#c9a96e] transition-all duration-300"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              <a
                href={`https://wa.me/${WHATSAPP}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 border border-[rgba(201,169,110,0.2)] flex items-center justify-center text-[#a89f96] hover:text-[#25D366] hover:border-[#25D366] transition-all duration-300"
              >
                <MessageCircle size={16} />
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-[#c9a96e] mb-5 font-medium">
              Explore
            </h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.explore.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#a89f96] hover:text-[#f5f0eb] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-[#c9a96e] mb-5 font-medium">
              Categories
            </h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.categories.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#a89f96] hover:text-[#f5f0eb] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-6 border-t border-[rgba(201,169,110,0.08)] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#a89f96] tracking-wide">
            © {year} Craft Studio. All rights reserved.
          </p>
          <p className="text-xs text-[#a89f96]">
            Handcrafted with passion.
          </p>
        </div>
      </div>
    </footer>
  );
}
