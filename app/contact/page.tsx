import type { Metadata } from "next";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Craft Studio for custom orders and inquiries.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <ContactForm />
      </div>
    </div>
  );
}
