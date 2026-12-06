import Link from "next/link";
import { Instagram, Lock } from "lucide-react";
import { Logo } from "./Logo";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-[#2B070D] text-[#FAF6F0]/75">
      {/* Üst alan: ortalanmış tek sütun */}
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-5 py-12 text-center text-sm">
        <Logo size={88} src="/images/logo.png" contain />
        <div>
          <p className="font-display text-2xl font-bold text-[#FAF6F0]">ÇEHOT</p>
          <p className="mt-1">{site.fullName}</p>
        </div>
        <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" aria-label={`Instagram ${site.instagram.handle}`}
          className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 px-5 py-2 font-semibold text-[#FAF6F0] transition hover:bg-[#D4AF37] hover:text-[#2B070D]">
          <Instagram size={18} /> {site.instagram.handle}
        </a>
      </div>

      {/* Alt bar: 3 eşit sütun, ortadaki öğe sayfanın tam ortasında */}
      <div className="border-t border-[#D4AF37]/40 bg-[#380A11]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-3 px-5 py-4 text-center text-xs leading-relaxed text-[#FAF6F0]/70 sm:text-sm md:grid-cols-3">
          <p className="md:text-left">
            {/* Mobilde tek satır: tam ad zaten footer'ın üstünde yazıyor */}
            <span className="whitespace-nowrap md:hidden">© 2026 ÇEHOT. Tüm hakları saklıdır.</span>
            <span className="hidden md:inline">© 2026 ÇEHOT — Çekmeköy Eğitimcileri Halk Oyunları Topluluğu. Tüm hakları saklıdır.</span>
          </p>
          <Link href="/admin" className="inline-flex items-center justify-center gap-1.5 text-xs text-[#FAF6F0] opacity-65 transition hover:text-[#D4AF37] hover:opacity-100 md:justify-self-center">
            <Lock size={12} aria-hidden /> Reserved Area
          </Link>
          <p className="md:text-right">{site.location}, Çekmeköy / İstanbul</p>
        </div>
      </div>
    </footer>
  );
}
