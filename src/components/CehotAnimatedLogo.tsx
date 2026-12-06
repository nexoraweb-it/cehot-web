"use client";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { RotateCcw } from "lucide-react";

// Gerçek logo, renk maskeleriyle 3 şeffaf PNG katmanına ayrıldı (public/images/logo-layers/).
// Tüm katmanlar 1024×1024 ve birebir hizalıdır; çember merkezi/yarıçapı bu tuvale göre ölçüldü.
const CX = 512.56, CY = 426.21, R = 236.08, MASK_W = 150;
const pt = (deg: number) => `${(CX + R * Math.cos((deg * Math.PI) / 180)).toFixed(2)} ${(CY + R * Math.sin((deg * Math.PI) / 180)).toFixed(2)}`;
// Sağ alttaki mavi uçtan (≈71°) saat yönünün tersine; kırmızı kuyruğun (≈-271°) ötesine kadar.
const MASK_PATH = `M${pt(76)} A${R} ${R} 0 0 0 ${pt(-102)} A${R} ${R} 0 0 0 ${pt(-280)}`;
const ease = [0.22, 1, 0.36, 1] as const;

export function CehotAnimatedLogo({ className = "" }: { className?: string }) {
  const [run, setRun] = useState(0);
  const reduce = useReducedMotion();
  const still = !!reduce;
  // Yazı katmanı 3.8 sn'ye kadar kesinlikle gizli (visibility: hidden); her oynatmada sıfırlanır.
  const [textsOn, setTextsOn] = useState(false);
  useEffect(() => {
    if (still) { setTextsOn(true); return; }
    setTextsOn(false);
    const id = window.setTimeout(() => setTextsOn(true), 3800);
    return () => window.clearTimeout(id);
  }, [run, still]);

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div className="relative aspect-square w-full overflow-hidden rounded-full border-[3px] border-[#D4AF37] bg-[#FAF6F0] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.6)] ring-4 ring-[#D4AF37]/20">
        <svg viewBox="0 0 1024 1024" role="img" aria-label="ÇEHOT — Çekmeköy Eğitimcileri Halk Oyunları Topluluğu logosu" className="absolute inset-0 h-full w-full">
          <defs>
            <mask id="cehot-ring-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1024" height="1024">
              <motion.path key={`m${run}`} d={MASK_PATH} fill="none" stroke="#fff" strokeWidth={MASK_W} pathLength={1} strokeDasharray={1}
                initial={still ? false : { strokeDashoffset: 1 }} animate={{ strokeDashoffset: 0 }}
                transition={still ? { duration: 0 } : { duration: 1.6, delay: 2.2, ease: "easeInOut" }} />
            </mask>
          </defs>

          {/* 3.8–5.0 sn — Yazılar: 3.8'e kadar opacity 0 + visibility hidden; sonra 0.35/blur(3px) → 1/blur(0) (5.0 sn) */}
          <g visibility={textsOn ? "visible" : "hidden"}>
          <motion.g key={`t${run}`}
            initial={still ? false : { opacity: 0, filter: "blur(3px)" }}
            animate={{ opacity: [0, 0, 0.35, 1], filter: ["blur(3px)", "blur(3px)", "blur(3px)", "blur(0px)"] }}
            transition={still ? { duration: 0 } : { duration: 5.0, times: [0, 0.76, 0.78, 1], ease: "easeOut" }}>
            <image href="/images/logo-layers/texts.png" width="1024" height="1024" />
          </motion.g>
          </g>

          {/* 2.2–3.8 sn — Çember: mavi uçtan saat yönünün tersine çizilir */}
          <g mask="url(#cehot-ring-mask)">
            <image href="/images/logo-layers/circle-arc.png" width="1024" height="1024" />
          </g>

          {/* 0–2.2 sn — Figürler + davul: zeybek süzülüşü, hafif salınım, büyüyerek oturma */}
          <motion.g key={`f${run}`} style={{ transformOrigin: "512px 640px" }}
            initial={still ? false : { opacity: 0, x: -30, y: 46, scale: 0.86, rotate: -3 }}
            animate={{ opacity: 1, x: [-30, 14, -6, 0], y: [46, 12, -8, 0], scale: [0.86, 0.97, 1.03, 1], rotate: [-3, 2.6, -1.6, 0] }}
            transition={still ? { duration: 0 } : { duration: 2.2, times: [0, 0.45, 0.8, 1], ease: "easeInOut", opacity: { duration: 0.7 } }}>
            <image href="/images/logo-layers/figures-and-drum.png" width="1024" height="1024" />
          </motion.g>
        </svg>
      </div>

      <button type="button" onClick={() => { if (!still) setTextsOn(false); setRun((n) => n + 1); }} aria-label="Logo animasyonunu tekrar oynat"
        className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/60 px-4 py-1.5 text-xs font-semibold text-[#D4AF37] transition hover:bg-[#D4AF37] hover:text-[#2B070D]">
        <RotateCcw size={14} /> Tekrar Oynat
      </button>
    </div>
  );
}
