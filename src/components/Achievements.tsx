"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Fotoğraflar: public/images/memories/ (1–5 ve 7–21). Yeni fotoğraf eklemek için dosyayı koyup listeye bir satır ekleyin.
type Slide = { src: string; label: string; note: string };
const captioned: Slide[] = [
  { src: "/images/memories/1.jpg", label: "Prova Anı", note: "Haftalık çalışmalarımızdan" },
  { src: "/images/memories/2.jpg", label: "Yemek Buluşması", note: "Topluluk ailemizle keyifli akşam yemeği" },
  { src: "/images/memories/3.jpg", label: "ÇEHOT Ruhu", note: "Her detayda topluluk izi" },
  { src: "/images/memories/4.jpg", label: "Adım Adım Uyum", note: "Birlikte ritim tutuyoruz" },
  { src: "/images/memories/5.jpg", label: "Topluluk Buluşması", note: "Eğitim camiası bir arada" },
];
const more: Slide[] = [
  { src: "/images/memories/7.jpg", label: "Kulis Buluşması", note: "Heyecan zirvede" },
  { src: "/images/memories/8.jpg", label: "Doğada Sofra", note: "Ailecek keyifli buluşma" },
  { src: "/images/memories/9.jpg", label: "Sahne Zamanı", note: "Adımlar birlikte" },
  { src: "/images/memories/10.jpg", label: "Hazırlık Günü", note: "Malzemeleri düzenliyoruz" },
  { src: "/images/memories/11.jpg", label: "Atölye Zamanı", note: "El emeğiyle süsler" },
  { src: "/images/memories/12.jpg", label: "Kostüm Düzeni", note: "Her parça yerli yerinde" },
  { src: "/images/memories/13.jpg", label: "Neşeli Poz", note: "Renkli eteklerle" },
  { src: "/images/memories/14.jpg", label: "ÇEHOT Ailesi", note: "Sahnede hep birlikte" },
  { src: "/images/memories/15.jpg", label: "Perde Öncesi", note: "Kulisteki son rötuşlar" },
  { src: "/images/memories/16.jpg", label: "Formamızla", note: "ÇEHOT’lu bir kare" },
  { src: "/images/memories/17.jpg", label: "Prova Havası", note: "Adımlar için buluştuk" },
  { src: "/images/memories/18.jpg", label: "Sahne Kareleri", note: "Gösterimizden anlar" },
  { src: "/images/memories/19.jpg", label: "Gösteri Sonrası", note: "Sahnede bir aradayız" },
  { src: "/images/memories/20.jpg", label: "Akşam Planı", note: "Fikirler ve sohbet" },
  { src: "/images/memories/21.jpg", label: "Halka Oyunu", note: "Ortadan bakış" },
];
const slides: Slide[] = [...captioned, ...more];
const altOf = (x: Slide) => `${x.label} — ${x.note}`;

export function Achievements() {
  const [[i, dir], setPage] = useState<[number, number]>([0, 0]);
  const go = (d: number) => setPage(([c]) => [(c + d + slides.length) % slides.length, d]);
  const s = slides[i];

  // Klavye okları: yalnızca bölüm ekrandayken ve bir form alanında yazılmıyorken.
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  useEffect(() => {
    if (!inView) return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [inView]);

  return (
    <section ref={ref} id="basarilar" className="mx-auto max-w-6xl px-5 py-24">
      <p className="eyebrow text-center">Sahne Anıları</p>
      <h2 className="mt-3 text-center font-display text-4xl font-bold md:text-5xl">Provadan sahneye, birlikte.</h2>

      <div className="mt-12 flex items-center justify-center gap-2 sm:gap-8" role="region" aria-roledescription="carousel" aria-label="Sahne anıları">
        <button onClick={() => go(-1)} aria-label="Önceki" className="grid h-10 w-10 shrink-0 sm:h-12 sm:w-12 place-items-center rounded-full border border-[#4A0E17]/30 bg-white text-[#4A0E17] transition hover:bg-[#4A0E17] hover:text-[#FAF6F0]"><ChevronLeft /></button>

        <div className="relative mx-auto aspect-[3/4] w-full max-w-[18rem] overflow-hidden rounded-[2rem] border-4 border-[#D4AF37] bg-[#2B070D] shadow-warm sm:max-w-sm">
          <AnimatePresence mode="wait" custom={dir} initial={false}>
            <motion.figure key={i} custom={dir} aria-live="polite"
              variants={{ enter: (d: number) => ({ opacity: 0, x: d * 80 }), center: { opacity: 1, x: 0 }, exit: (d: number) => ({ opacity: 0, x: d * -80 }) }}
              initial="enter" animate="center" exit="exit" transition={{ duration: 0.35 }}
              drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.25} style={{ touchAction: "pan-y" }}
              onDragEnd={(_, info) => { if (info.offset.x < -50 || info.velocity.x < -400) go(1); else if (info.offset.x > 50 || info.velocity.x > 400) go(-1); }}
              className="absolute inset-0 cursor-grab active:cursor-grabbing">
              {/* Arka plan: aynı fotoğrafın bulanık hâli (kenar boşluklarını doldurur); ön plan: kırpmadan tam görsel */}
              <Image src={s.src} alt="" aria-hidden fill sizes="96px" quality={30} className="pointer-events-none select-none scale-125 object-cover opacity-60 blur-2xl" draggable={false} />
              <Image src={s.src} alt={altOf(s)} fill sizes="(min-width:640px) 384px, 288px" className="pointer-events-none select-none object-contain" priority={i === 0} draggable={false} />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-5 pt-24 text-[#FAF6F0]">
                <span className="block font-display text-2xl font-bold drop-shadow">{s.label}</span>
                <span className="text-sm text-[#D4AF37] drop-shadow">{s.note}</span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <button onClick={() => go(1)} aria-label="Sonraki" className="grid h-10 w-10 shrink-0 sm:h-12 sm:w-12 place-items-center rounded-full border border-[#4A0E17]/30 bg-white text-[#4A0E17] transition hover:bg-[#4A0E17] hover:text-[#FAF6F0]"><ChevronRight /></button>
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {slides.map((x, k) => (
          <button key={x.src} aria-label={`${k + 1}. fotoğrafa git`} aria-current={k === i} onClick={() => setPage([k, k > i ? 1 : -1])}
            className={`h-2.5 rounded-full transition-all ${k === i ? "w-8 bg-[#D4AF37]" : "w-2.5 bg-[#4A0E17]/30 hover:bg-[#4A0E17]/60"}`} />
        ))}
      </div>
    </section>
  );
}
