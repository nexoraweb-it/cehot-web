import { CalendarDays, Clock, MapPin, Medal, Sparkles, Theater } from "lucide-react";
import { Reveal } from "./Reveal";
import { site } from "@/lib/site";

const reasons = [
  { icon: Medal, title: "Gösteri ve Sosyal Sorumluluk", text: "Yıl sonu gösterileri ve yardım kuruluşları yararına projelerle sahne deneyimini anlamlı kılarız." },
  { icon: Theater, title: "Sahne Disiplini", text: "Düzenli prova, ortak ritim ve sahne bilinciyle çalışır; her gösteriye hazırlıklı çıkarız." },
  { icon: Sparkles, title: "Sıfırdan Başlayanlara Uygun", text: "Temel adımlardan figürlere kademeli program. Daha önce hiç oynamamış olmanız sorun değil." },
  { icon: CalendarDays, title: "Sosyalleşme", text: "Provalardan sonra sohbet, ortak etkinlikler ve yolculuklarla kalıcı dostluklar." },
];

export function Why() {
  return (
    <section id="neden" className="bg-ink py-24 text-cream">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="eyebrow !text-gold-light">Neden ÇEHOT?</p>
          <h2 className="mt-3 max-w-2xl font-display text-4xl font-bold md:text-5xl">Düzenli, disiplinli ve sıcacık bir çalışma ortamı.</h2>
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.08}>
              <div className="flex h-full gap-5 rounded-2xl border border-cream/10 bg-cream/5 p-6">
                <r.icon className="mt-1 shrink-0 text-gold" size={28} />
                <div><h3 className="font-display text-xl font-bold">{r.title}</h3><p className="mt-1 leading-relaxed text-cream/75">{r.text}</p></div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.1}>
          <div className="mt-10 rounded-3xl bg-gradient-to-r from-[#4A0E17] to-[#2B070D] p-8 text-center">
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
