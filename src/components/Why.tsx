import { CalendarDays, Clock, MapPin } from "lucide-react";
import { Certificate } from "./Certificate";
import { Reveal } from "./Reveal";
import { site } from "@/lib/site";

const reasons = [
  "Gösteri ve Sosyal Sorumluluk",
  "Sahne Disiplini",
  "Sıfırdan Başlayanlara Uygun",
  "Sosyalleşme",
];

export function Why() {
  return (
    <section id="neden" className="bg-ink py-24 text-cream">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="text-center">
          <p className="eyebrow !text-gold-light">Neden ÇEHOT?</p>
          <h2 className="mx-auto mt-3 max-w-3xl font-display text-2xl font-bold leading-snug sm:text-3xl md:text-4xl">ÇEHOT, dans etmek için bir araya gelen insanların, dans sayesinde kocaman bir aileye dönüşmesidir.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-cream/75">Çünkü biz ÇEHOT’ta sadece dans etmiyoruz, birlikte güzel bir hayatın ritmini yakalıyoruz!</p>
        </Reveal>
        <Reveal delay={0.05} className="mt-12">
          <Certificate />
        </Reveal>
        <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-3 sm:gap-5">
          {reasons.map((r, i) => (
            <Reveal key={r} delay={i * 0.06}>
              <p className="flex h-full min-h-[4.5rem] items-center justify-center rounded-2xl border border-cream/10 bg-cream/5 px-3 py-4 text-center font-display text-base font-bold leading-snug sm:min-h-[5.5rem] sm:px-6 sm:text-xl">
                {r}
              </p>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.1} className="mt-14">
          <div className="rounded-3xl bg-gradient-to-r from-[#4A0E17] to-[#2B070D] p-8 text-center">
            <h3 className="font-display text-2xl font-bold text-[#FAF6F0]">Çalışma Düzeni</h3>
            <div className="mx-auto mt-8 grid max-w-5xl gap-8 md:grid-cols-3 md:divide-x md:divide-[#FAF6F0]/15">
              <div className="px-4">
                <CalendarDays className="mx-auto text-[#D4AF37]" size={28} />
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">Günler</p>
                <p className="mt-2 font-display text-xl font-bold text-[#FAF6F0]">{site.schedule[0].day}</p>
              </div>
              <div className="px-4">
                <Clock className="mx-auto text-[#D4AF37]" size={28} />
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">Saat</p>
                <p className="mt-2 font-display text-xl font-bold text-[#FAF6F0]">{site.schedule[0].time}</p>
              </div>
              <div className="px-4">
                <MapPin className="mx-auto text-[#D4AF37]" size={28} />
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">Konum</p>
                <p className="mt-2 font-display text-xl font-bold text-[#FAF6F0]">{site.location}</p>
                <p className="mt-1 break-words text-sm leading-relaxed text-[#FAF6F0]/75">{site.address}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
