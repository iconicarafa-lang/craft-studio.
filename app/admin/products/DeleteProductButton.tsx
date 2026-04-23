"use client";

import { useState } from "react";
import { deleteProduct } from "@/lib/actions/admin";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function DeleteProductButton({
  productId,
  productTitle,
}: {
  productId: string;
  productTitle: string;
}) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleDelete() {
    if (!confirm(`Delete "${productTitle}"? This cannot be undone.`)) return;
    setLoading(true);
    const result = await deleteProduct(productId);
    setLoading(false);
    if (result.success) {
      toast.success("Product deleted.");
      router.refresh();
    } else {
      toast.error(result.error || "Failed to delete.");
    }
  }

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      className="w-8 h-8 border border-[rgba(255,100,100,0.2)] flex items-center justify-center text-[#a89f96] hover:text-red-400 hover:border-red-500/40 transition-colors disabled:opacity-50"
    >
      {loading ? (
        <div className="w-3 h-3 border border-red-400/30 border-t-red-400 rounded-full animate-spin" />
      ) : (
        <Trash2 size={13} />
      )}
    </button>
  );
}
