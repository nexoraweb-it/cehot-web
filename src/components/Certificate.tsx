"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";

const ALT = "LÖSEV Yaşam Sertifikası: Lösemili Çocuklar Vakfı'nın ÇEHOT'a teşekkür belgesi";

export function Certificate() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [open]);

  return (
    <>
      <figure className="mx-auto w-[92%] max-w-[37.5rem] sm:w-full">
        <button type="button" onClick={() => setOpen(true)} aria-label="Sertifikayı büyüt"
          className="group relative block w-full rounded-2xl border border-gold/60 bg-cream/5 p-2 shadow-2xl shadow-black/40 ring-1 ring-cream/10 transition hover:border-gold sm:p-3">
          <Image src="/images/losev.jpg" alt={ALT} width={1034} height={765} sizes="(min-width: 768px) 600px, 92vw"
            className="h-auto w-full rounded-lg" />
          <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-ink/80 px-3 py-1.5 text-xs font-semibold text-cream opacity-90 backdrop-blur transition group-hover:bg-gold group-hover:text-ink sm:bottom-6 sm:right-6">
            <ZoomIn size={14} aria-hidden /> Büyüt
          </span>
        </button>
        <figcaption className="mt-3 text-center text-sm text-cream/60">LÖSEV Yaşam Sertifikası</figcaption>
      </figure>

      {open && (
        <div role="dialog" aria-modal="true" aria-label="LÖSEV Yaşam Sertifikası" onClick={() => setOpen(false)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-3 sm:p-8">
          <button type="button" onClick={() => setOpen(false)} aria-label="Kapat"
            className="absolute right-3 top-3 rounded-full bg-cream/15 p-2.5 text-cream transition hover:bg-cream/30 sm:right-6 sm:top-6">
            <X size={22} />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/losev.jpg" alt={ALT} onClick={(e) => e.stopPropagation()}
            className="max-h-full max-w-full rounded-lg object-contain shadow-2xl" />
        </div>
      )}
    </>
  );
}
