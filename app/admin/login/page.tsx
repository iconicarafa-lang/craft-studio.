"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { adminLogin } from "@/lib/actions/admin";
import { Eye, EyeOff, LogIn } from "lucide-react";
import { toast } from "sonner";

export default function AdminLoginPage() {
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const result = await adminLogin(formData);
    setLoading(false);
    if (result.success) {
      router.push("/admin");
      router.refresh();
    } else {
      toast.error(result.error || "Invalid credentials.");
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-4">
      {/* Background accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 50% 30%, rgba(201,169,110,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="relative w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="flex justify-center mb-4">
            <div className="w-10 h-10 border border-[#c9a96e] rotate-45 flex items-center justify-center">
              <div className="w-3 h-3 bg-[#c9a96e]" />
            </div>
          </div>
          <h1 className="font-display text-2xl text-[#f5f0eb]">
            Craft <span className="text-[#c9a96e]">Studio</span>
          </h1>
          <p className="text-xs tracking-widest uppercase text-[#a89f96] mt-1">Admin Panel</p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="border border-[rgba(201,169,110,0.12)] bg-[#111111] p-8 flex flex-col gap-5"
        >
          <div>
            <label htmlFor="admin-email" className="block text-[10px] tracking-[0.2em] uppercase text-[#a89f96] mb-2">
              Email
            </label>
            <input
              id="admin-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="admin@craftstudio.com"
              className="w-full bg-[#0d0d0d] border border-[rgba(201,169,110,0.12)] focus:border-[#c9a96e] text-[#f5f0eb] text-sm px-4 py-3 outline-none transition-colors duration-200 placeholder:text-[#333]"
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="block text-[10px] tracking-[0.2em] uppercase text-[#a89f96] mb-2">
              Password
            </label>
            <div className="relative">
              <input
                id="admin-password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                placeholder="••••••••"
                className="w-full bg-[#0d0d0d] border border-[rgba(201,169,110,0.12)] focus:border-[#c9a96e] text-[#f5f0eb] text-sm px-4 py-3 pr-11 outline-none transition-colors duration-200 placeholder:text-[#333]"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#a89f96] hover:text-[#f5f0eb] transition-colors"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            id="admin-login-btn"
            disabled={loading}
            className="flex items-center justify-center gap-3 py-3 bg-[#c9a96e] hover:bg-[#e8d4a8] text-[#0a0a0a] text-sm font-semibold tracking-widest uppercase transition-colors duration-300 disabled:opacity-50 mt-2"
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-[#0a0a0a]/30 border-t-[#0a0a0a] rounded-full animate-spin" />
            ) : (
              <LogIn size={16} />
            )}
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}
