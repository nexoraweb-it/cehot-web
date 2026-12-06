import Image from "next/image";
import { Reveal } from "./Reveal";
import { teams } from "@/lib/site";

export function Teams() {
  return (
    <section id="ekipler" className="bg-cream-deep py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="text-center">
          <p className="eyebrow">Ekiplerimiz</p>
          <h2 className="mt-3 font-display text-4xl font-bold md:text-5xl">Altı Ekip, Tek Ruh.</h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {teams.map((t, i) => (
            <Reveal key={t.name} delay={(i % 3) * 0.08}>
              <article className="overflow-hidden rounded-3xl bg-[#2B070D] text-[#FAF6F0] shadow-warm">
                <div className="relative aspect-[16/10] bg-gradient-to-br from-[#4A0E17] to-[#2B070D]">
                  <Image src={t.image} alt={t.name} fill sizes="(min-width:1024px) 384px, (min-width:768px) 50vw, 100vw" className="object-cover" />
                  <span className="absolute inset-x-0 bottom-0 h-1 bg-[#D4AF37]" />
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">{t.region}</p>
                  <h3 className="mt-1 font-display text-2xl font-bold">{t.name}</h3>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
