import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";

const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "905062730902";

interface WhatsAppCTAProps {
  productTitle: string;
  variant?: "full" | "compact";
}

export default function WhatsAppCTA({
  productTitle,
  variant = "full",
}: WhatsAppCTAProps) {
  const message = encodeURIComponent(
    `Hello! I'm interested in your product: "${productTitle}". Could you please provide more information?`
  );
  const href = `https://wa.me/${WHATSAPP}?text=${message}`;

  if (variant === "compact") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#25D366] hover:bg-[#20b956] text-white text-sm font-medium transition-colors duration-300"
      >
        <MessageCircle size={16} />
        WhatsApp
      </a>
    );
  }

  return (
    <div className="border border-[rgba(201,169,110,0.15)] p-6 bg-[#111111]">
      <h3 className="font-display text-lg text-[#f5f0eb] mb-2">
        Interested in this piece?
      </h3>
      <p className="text-sm text-[#a89f96] mb-5 leading-relaxed">
        Contact us directly for pricing, customization options, and availability.
        We reply quickly on WhatsApp.
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-3 px-6 py-3 bg-[#25D366] hover:bg-[#20b956] text-white text-sm font-medium tracking-wide uppercase transition-colors duration-300"
        >
          <MessageCircle size={18} />
          Chat on WhatsApp
        </a>
        <Link
          href="/contact"
          className="flex items-center justify-center gap-3 px-6 py-3 border border-[rgba(201,169,110,0.3)] text-[#c9a96e] hover:border-[#c9a96e] text-sm tracking-wide uppercase transition-colors duration-300"
        >
          <Phone size={18} />
          Contact Form
        </Link>
      </div>
    </div>
  );
}
