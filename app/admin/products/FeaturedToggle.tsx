"use client";

import { useState } from "react";
import { setProductFeatured } from "@/lib/actions/admin";
import { Star } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function FeaturedToggle({
  productId,
  featured,
}: {
  productId: string;
  featured: boolean;
}) {
  const [loading, setLoading] = useState(false);
  const [isFeatured, setIsFeatured] = useState(featured);
  const router = useRouter();

  async function toggle() {
    setLoading(true);
    const newVal = !isFeatured;
    setIsFeatured(newVal);
    const result = await setProductFeatured(productId, newVal);
    setLoading(false);
    if (!result.success) {
      setIsFeatured(!newVal);
      toast.error("Failed to update featured status.");
    } else {
      router.refresh();
    }
  }

  return (
    <button
      onClick={toggle}
      disabled={loading}
      className={`transition-colors disabled:opacity-50 ${
        isFeatured ? "text-[#c9a96e]" : "text-[#333] hover:text-[#a89f96]"
      }`}
      title={isFeatured ? "Remove from featured" : "Set as featured"}
    >
      <Star size={18} fill={isFeatured ? "currentColor" : "none"} />
    </button>
  );
}
