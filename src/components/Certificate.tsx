"use client";

import { useRef, useState } from "react";
import Image from "next/image";

const ALT = "LÖSEV Yaşam Sertifikası: Lösemili Çocuklar Vakfı'nın ÇEHOT'a teşekkür belgesi";
const MAX = 4;

type T = { s: number; x: number; y: number };

// Yalnızca bu görsel kendi içinde yakınlaştırılır: iki parmak, çift dokunuş/çift tık, büyükken sürükleme.
export function Certificate() {
  const box = useRef<HTMLDivElement>(null);
  const pts = useRef(new Map<number, { x: number; y: number }>());
  const start = useRef<{ d: number; t: T; cx: number; cy: number } | null>(null);
  const lastTap = useRef(0);
  const drag = useRef<{ x: number; y: number; t: T } | null>(null);
  const [t, setT] = useState<T>({ s: 1, x: 0, y: 0 });
  const tr = useRef(t);
  const set = (n: T) => { tr.current = n; setT(n); };

  const clamp = (n: T): T => {
    const r = box.current!.getBoundingClientRect();
    const s = Math.min(MAX, Math.max(1, n.s));
    const mx = (r.width * (s - 1)) / 2, my = (r.height * (s - 1)) / 2;
    return { s, x: Math.min(mx, Math.max(-mx, n.x)), y: Math.min(my, Math.max(-my, n.y)) };
  };
  const reset = () => set({ s: 1, x: 0, y: 0 });
  const center = () => { const r = box.current!.getBoundingClientRect(); return { cx: r.left + r.width / 2, cy: r.top + r.height / 2 }; };

  // (px,py) noktasını sabit tutarak yeni ölçeğe geç
  const zoomAt = (px: number, py: number, s: number, from: T = tr.current) => {
    const { cx, cy } = center();
    const k = Math.min(MAX, Math.max(1, s)) / from.s;
    return clamp({ s: from.s * k, x: px - cx - (px - cx - from.x) * k, y: py - cy - (py - cy - from.y) * k });
  };

  const dist = () => { const [a, b] = [...pts.current.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
  const mid = () => { const [a, b] = [...pts.current.values()]; return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; };

  const down = (e: React.PointerEvent) => {
    pts.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    if (pts.current.size === 2) { const m = mid(); start.current = { d: dist(), t: tr.current, cx: m.x, cy: m.y }; drag.current = null; }
    else if (pts.current.size === 1) {
      drag.current = { x: e.clientX, y: e.clientY, t: tr.current };
      if (e.pointerType === "touch") {
        const now = Date.now();
        if (now - lastTap.current < 300) { tr.current.s > 1 ? reset() : set(zoomAt(e.clientX, e.clientY, 2.5)); lastTap.current = 0; }
        else lastTap.current = now;
      }
    }
  };
  const move = (e: React.PointerEvent) => {
    if (!pts.current.has(e.pointerId)) return;
    pts.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.current.size === 2 && start.current) {
      const m = mid(), st = start.current;
      const z = zoomAt(st.cx, st.cy, st.t.s * (dist() / st.d), st.t);
      set(clamp({ ...z, x: z.x + (m.x - st.cx), y: z.y + (m.y - st.cy) }));
    } else if (pts.current.size === 1 && drag.current && tr.current.s > 1) {
      const d = drag.current;
      set(clamp({ s: d.t.s, x: d.t.x + e.clientX - d.x, y: d.t.y + e.clientY - d.y }));
    }
  };
  const up = (e: React.PointerEvent) => {
    pts.current.delete(e.pointerId);
    start.current = null;
    if (pts.current.size === 1) { const [p] = [...pts.current.values()]; drag.current = { x: p.x, y: p.y, t: tr.current }; }
    else drag.current = null;
    if (pts.current.size === 0 && tr.current.s < 1.05) reset(); // neredeyse 1x ise normale dön
  };

  const zoomed = t.s > 1;
  return (
    <figure className="mx-auto w-[92%] max-w-[37.5rem] sm:w-full">
      <div className="rounded-2xl border border-gold/60 bg-cream/5 p-2 shadow-2xl shadow-black/40 ring-1 ring-cream/10 sm:p-3">
        <div ref={box} className="relative overflow-hidden rounded-lg"
          // Yakınlaştırılmamışken dikey sayfa kaydırması serbest; büyükken sürükleme görsele ait.
          style={{ touchAction: zoomed ? "none" : "pan-y", cursor: zoomed ? "grab" : "zoom-in" }}
          onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
          onDoubleClick={(e) => { if (e.nativeEvent instanceof MouseEvent) { tr.current.s > 1 ? reset() : set(zoomAt(e.clientX, e.clientY, 2.5)); } }}>
          <Image src="/images/losev.jpg" alt={ALT} width={1034} height={765} sizes="(min-width: 768px) 600px, 92vw" draggable={false}
            className="block h-auto w-full select-none"
            style={{ transform: `translate(${t.x}px, ${t.y}px) scale(${t.s})`, transition: pts.current.size ? "none" : "transform .2s ease-out" }} />
        </div>
      </div>
      <figcaption className="mt-3 flex items-center justify-center gap-3 text-center text-sm text-cream/60">
        <span>LÖSEV Yaşam Sertifikası</span>
        {zoomed
          ? <button type="button" onClick={reset} className="rounded-full border border-gold/60 px-3 py-0.5 text-xs font-semibold text-gold-light transition hover:bg-gold hover:text-ink">Sıfırla</button>
          : <span className="text-xs text-cream/40">İki parmakla veya çift dokunarak yakınlaştırın</span>}
      </figcaption>
    </figure>
  );
}
