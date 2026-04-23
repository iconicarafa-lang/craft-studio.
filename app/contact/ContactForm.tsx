"use client";

import { useState } from "react";
import { submitContactForm } from "@/lib/actions/contact";
import { MessageCircle, Mail, Phone, MapPin, Send } from "lucide-react";
import { toast } from "sonner";

const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "905062730902";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const result = await submitContactForm(formData);
    setLoading(false);
    if (result.success) {
      toast.success("Message sent! We'll get back to you shortly.");
      (e.target as HTMLFormElement).reset();
    } else {
      toast.error(result.error || "Something went wrong.");
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
      {/* Info Column */}
      <div>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-px bg-[#c9a96e]" />
          <span className="text-[10px] tracking-[0.4em] uppercase text-[#c9a96e]">Get in Touch</span>
        </div>
        <h1 className="font-display text-4xl md:text-5xl text-[#f5f0eb] mb-6 leading-tight">
          Let&apos;s create
          <span className="block text-gold-gradient">something together.</span>
        </h1>
        <p className="text-[#a89f96] leading-relaxed mb-10">
          Whether you have a specific piece in mind or you&apos;re just starting to think
          about it — reach out. We love discussing ideas, no matter how early the stage.
        </p>

        <div className="flex flex-col gap-5">
          <a
            href={`https://wa.me/${WHATSAPP}?text=Hello! I'd like to discuss a project.`}
            target="_blank"
            rel="noopener noreferrer"
            id="contact-whatsapp"
            className="flex items-center gap-4 p-5 border border-[rgba(201,169,110,0.12)] bg-[#111111] hover:border-[rgba(201,169,110,0.4)] transition-colors duration-300 group"
          >
            <div className="w-10 h-10 bg-[#25D366] flex items-center justify-center shrink-0">
              <MessageCircle size={18} className="text-white" />
            </div>
            <div>
              <p className="text-xs tracking-widest uppercase text-[#c9a96e] mb-1">WhatsApp</p>
              <p className="text-sm text-[#f5f0eb]">+{WHATSAPP}</p>
            </div>
          </a>

          <div className="flex items-center gap-4 p-5 border border-[rgba(201,169,110,0.12)] bg-[#111111]">
            <div className="w-10 h-10 border border-[rgba(201,169,110,0.2)] flex items-center justify-center shrink-0">
              <Mail size={16} className="text-[#c9a96e]" />
            </div>
            <div>
              <p className="text-xs tracking-widests uppercase text-[#c9a96e] mb-1">Email</p>
              <p className="text-sm text-[#f5f0eb]">hello@craftstudio.com</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-5 border border-[rgba(201,169,110,0.12)] bg-[#111111]">
            <div className="w-10 h-10 border border-[rgba(201,169,110,0.2)] flex items-center justify-center shrink-0">
              <MapPin size={16} className="text-[#c9a96e]" />
            </div>
            <div>
              <p className="text-xs tracking-widests uppercase text-[#c9a96e] mb-1">Workshop</p>
              <p className="text-sm text-[#f5f0eb]">By appointment only</p>
            </div>
          </div>
        </div>
      </div>

      {/* Form Column */}
      <div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-name" className="block text-[10px] tracking-[0.2em] uppercase text-[#a89f96] mb-2">
                Name *
              </label>
              <input
                id="contact-name"
                name="name"
                required
                placeholder="Your name"
                className="w-full bg-[#111111] border border-[rgba(201,169,110,0.12)] focus:border-[#c9a96e] text-[#f5f0eb] text-sm px-4 py-3 outline-none transition-colors duration-200 placeholder:text-[#4a4a4a]"
              />
            </div>
            <div>
              <label htmlFor="contact-phone" className="block text-[10px] tracking-[0.2em] uppercase text-[#a89f96] mb-2">
                Phone
              </label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                placeholder="+1 234 567 8900"
                className="w-full bg-[#111111] border border-[rgba(201,169,110,0.12)] focus:border-[#c9a96e] text-[#f5f0eb] text-sm px-4 py-3 outline-none transition-colors duration-200 placeholder:text-[#4a4a4a]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-email" className="block text-[10px] tracking-[0.2em] uppercase text-[#a89f96] mb-2">
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              placeholder="your@email.com"
              className="w-full bg-[#111111] border border-[rgba(201,169,110,0.12)] focus:border-[#c9a96e] text-[#f5f0eb] text-sm px-4 py-3 outline-none transition-colors duration-200 placeholder:text-[#4a4a4a]"
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-[10px] tracking-[0.2em] uppercase text-[#a89f96] mb-2">
              Message *
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={7}
              placeholder="Describe what you have in mind..."
              className="w-full bg-[#111111] border border-[rgba(201,169,110,0.12)] focus:border-[#c9a96e] text-[#f5f0eb] text-sm px-4 py-3 outline-none transition-colors duration-200 resize-none placeholder:text-[#4a4a4a]"
            />
          </div>

          <button
            type="submit"
            id="contact-submit"
            disabled={loading}
            className="flex items-center justify-center gap-3 py-4 bg-[#c9a96e] hover:bg-[#e8d4a8] text-[#0a0a0a] text-sm font-semibold tracking-widest uppercase transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-[#0a0a0a]/30 border-t-[#0a0a0a] rounded-full animate-spin" />
            ) : (
              <Send size={16} />
            )}
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </div>
  );
}
