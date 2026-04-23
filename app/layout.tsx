import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Craft Studio — Handcrafted Wood & Metal",
    template: "%s | Craft Studio",
  },
  description:
    "Premium handcrafted wood and metal products. Each piece is uniquely designed and crafted with passion.",
  keywords: ["handcrafted", "wood", "metal", "furniture", "custom", "luxury"],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Craft Studio",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <Toaster
          theme="dark"
          toastOptions={{
            style: {
              background: "#1a1a1a",
              border: "1px solid rgba(201, 169, 110, 0.2)",
              color: "#f5f0eb",
            },
          }}
        />
      </body>
    </html>
  );
}
