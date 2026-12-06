import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="biz" className="mx-auto max-w-6xl px-5 py-24 md:py-28">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow">Misyonumuz</p>
          <h2 className="mt-3 font-display text-4xl font-bold leading-tight md:text-5xl">Eğitim camiasından doğan, tüm halka açılan bir topluluk.</h2>
          <span aria-hidden="true" className="mt-8 block h-px w-16 bg-gold" />
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-7 lg:border-l lg:border-gold/25 lg:pl-12 lg:pt-9">
          <p className="text-lg leading-relaxed text-ink-soft">
            ÇEHOT, Çekmeköy’de 2025 yılında Çekmeköy ve çevre ilçelerde görev yapan ya da görev yapmış eğitim camiasının, halk oyunlarımızı
            yaşatması için kurulmuş sosyal bir topluluktur. Atatürk’ün izinde ve Cumhuriyet’in kültürel mirasına sahip çıkan bir anlayışla,
            herhangi bir kâr amacı gütmeden halk oyunlarımızı yaşatmak ve yaymak için çalışır.
          </p>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">
            Eğitim camiası için doğsa da yoğun ilgiyle tüm halka hitap eder; yıl sonu gösterileri ve sosyal sorumluluk projeleriyle
            (2026'da LÖSEV yararına yapılan gösteri dahil) yardım kuruluşlarına destek olmaya büyüyen ailesiyle devam eder.
          </p>
        </Reveal>
      </div>

      <Reveal delay={0.2}>
        <figure className="mx-auto mt-20 max-w-3xl text-center">
          <div aria-hidden="true" className="flex items-center justify-center gap-4">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/70" />
            <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/70" />
          </div>
          <blockquote className="mt-8 font-display text-2xl italic leading-snug text-ink md:text-3xl">
            Atatürk’ün izinde, kâr amacı gütmeden — sahnede ve sosyal sorumlulukta omuz omuza.
          </blockquote>
        </figure>
      </Reveal>
    </section>
  );
}
