"use client";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="group inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 px-5 py-2.5 text-sm font-semibold text-[#E6BD6F] transition hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 hover:text-[#FAF6F0]"
    >
      <ArrowUp size={16} className="transition group-hover:-translate-y-0.5" aria-hidden="true" />
      Siteye Geri Dön
    </button>
  );
}
