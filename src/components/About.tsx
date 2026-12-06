import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="biz" className="mx-auto max-w-6xl px-5 py-24 text-center md:py-28">
      <Reveal className="mx-auto max-w-4xl">
        <p className="eyebrow">Misyonumuz</p>
        <h2 className="mt-3 font-display text-4xl font-bold leading-tight md:text-5xl">Eğitim Camiasından Doğan, Samimi, Harika Bir Aile</h2>
        <span aria-hidden="true" className="mx-auto mt-8 block h-px w-16 bg-gold" />
      </Reveal>

      <Reveal delay={0.1} className="mx-auto mt-10 max-w-3xl space-y-5">
        <p className="text-lg leading-relaxed text-ink-soft">ÇEHOT, Çekmeköy’de 2025 yılında Çekmeköy ve çevre ilçelerde görev yapan eğitim camiasının, halk oyunlarımızı yaşatması için kurduğu sosyal bir topluluktur.</p>
        <p className="text-lg leading-relaxed text-ink-soft">ÇEHOT; Atatürk’ün izinde ve Cumhuriyet’in kültürel mirasına sahip çıkan bir anlayışla, herhangi bir kâr amacı gütmeden halk oyunlarımızı yaşatmak ve yaymak için çalışır.</p>
        <p className="text-lg leading-relaxed text-ink-soft">Her ne kadar eğitim camiası için doğsa da, son yıllarda vatandaşlarımızın yoğun ilgisi sonucu, tüm halkımıza hitap etmeye başlamıştır.</p>
        <p className="text-lg leading-relaxed text-ink-soft">Yıl sonu gösterileri ve sosyal sorumluluk projeleriyle, yardım kuruluşlarına destek olmaya, her zaman devam edecektir.</p>
      </Reveal>

      <Reveal delay={0.2}>
        <figure className="mx-auto mt-16 max-w-3xl">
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
