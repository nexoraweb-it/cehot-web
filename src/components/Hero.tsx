"use client";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { CehotAnimatedLogo } from "./CehotAnimatedLogo";

// Geleneksel eşkenar dörtgen / kilim dokusu — opaklık %4,5.
const kilimTexture = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 64 64'><g fill='none' stroke='#D4AF37' stroke-width='1'><path d='M32 4 60 32 32 60 4 32Z'/><path d='M32 18 46 32 32 46 18 32Z'/><path d='M0 0l8 8M64 0l-8 8M0 64l8-8M64 64l-8-8'/></g><circle cx='32' cy='32' r='2' fill='#D4AF37'/></svg>`
)}")`;

const fade = (delay: number) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay } });

export function Hero() {
  return (
    <section
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 pb-20 pt-28 text-center text-[#FAF6F0]"
      style={{ background: "radial-gradient(ellipse at 50% 30%, #4A0E17 0%, #3A0A12 55%, #2B070D 100%)" }}
    >
      <div className="pointer-events-none absolute inset-0 opacity-[0.045]" style={{ backgroundImage: kilimTexture, backgroundSize: "64px 64px" }} aria-hidden />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4AF37]/10 blur-3xl" aria-hidden />

      <div className="relative mx-auto flex max-w-3xl flex-col items-center">
        <CehotAnimatedLogo className="mb-8 w-60 sm:w-72" />
        <motion.h1 {...fade(0.2)} className="mt-2 text-balance font-display text-[clamp(1.25rem,6.6vw,1.875rem)] font-semibold leading-tight sm:text-4xl md:text-5xl">
          <span className="block whitespace-nowrap">Kültürümüzü <span className="text-[#D4AF37]">Adım Adım</span></span>
          <span className="block whitespace-nowrap">Yaşıyor ve Yaşatıyoruz</span>
        </motion.h1>
        <motion.p {...fade(0.4)} className="mt-6 max-w-2xl text-base leading-relaxed text-[#FAF6F0]/85 sm:text-lg">
          Çekmeköy ve çevre ilçelerimizden halk oyunları sevdalılarının bir araya geldiği topluluğumuzda, Anadolu’nun halk danslarını özveriyle ve
          yöresinin uzman eğitmenleriyle çalışır, sahne heyecanını hep birlikte yaşarız. İster çok tecrübeli olun ister ilk defa başlayın; Yeriniz Tam da
          Burası, ÇEHOT…
        </motion.p>

        <motion.div {...fade(0.55)} className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a href="#basvuru" className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-8 py-4 font-bold text-[#2B070D] shadow-[0_10px_30px_-8px_rgba(212,175,55,.6)] transition hover:-translate-y-0.5 hover:brightness-110">
            Aramıza Katıl <ArrowRight size={18} />
          </a>
          <a href="#biz" className="inline-flex items-center gap-2 rounded-full border border-[#FAF6F0]/40 px-8 py-4 font-semibold text-[#FAF6F0] transition hover:border-[#D4AF37] hover:text-[#D4AF37]">
            Misyonumuzu İncele
          </a>
        </motion.div>
      </div>
      <a href="#biz" aria-label="Aşağı kaydır" className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce text-[#FAF6F0]/60"><ChevronDown /></a>
    </section>
  );
}
