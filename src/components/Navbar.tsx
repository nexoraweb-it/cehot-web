"use client";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";

const links = [
  { href: "#biz", label: "Biz Kimiz" },
  { href: "#neden", label: "Neden ÇEHOT?" },
  { href: "#ekipler", label: "Ekiplerimiz" },
  { href: "#basarilar", label: "Sahne Anıları" },
];

export function Navbar() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition ${solid || open ? "bg-crimson-dark/95 shadow-lg backdrop-blur" : "bg-gradient-to-b from-[#2B070D]/90 to-transparent"}`}>
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#" className="flex items-center gap-3 font-display text-2xl font-bold tracking-wide text-[#FAF6F0]"><Logo size={44} />ÇEHOT</a>
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}><a href={l.href} className="text-sm font-medium text-[#FAF6F0] transition hover:text-[#D4AF37]">{l.label}</a></li>
          ))}
          <li><a href="#basvuru" className="btn-gold !px-5 !py-2 text-sm">Aramıza Katıl</a></li>
        </ul>
        <div className="flex items-center gap-3 md:hidden">
          <a href="#basvuru" onClick={() => setOpen(false)} className="whitespace-nowrap rounded-full bg-gold px-3.5 py-1.5 text-xs font-bold text-ink shadow-md transition hover:bg-gold-light">Aramıza Katıl</a>
          <button className="text-cream" aria-label={open ? "Menüyü kapat" : "Menüyü aç"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      {open && (
        <ul className="space-y-1 px-5 pb-5 md:hidden">
          {links.map((l) => (
            <li key={l.href}><a href={l.href} onClick={() => setOpen(false)} className="block py-2 text-cream/90">{l.label}</a></li>
          ))}
          <li><a href="#basvuru" onClick={() => setOpen(false)} className="btn-gold mt-2 w-full">Aramıza Katıl</a></li>
        </ul>
      )}
    </header>
  );
}
