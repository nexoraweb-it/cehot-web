import { Reveal } from "./Reveal";
import { ApplicationForm } from "./ApplicationForm";
import { BackToTop } from "./BackToTop";

const kilim = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 64 64'><g fill='none' stroke='#D4AF37' stroke-width='1'><path d='M32 4 60 32 32 60 4 32Z'/><path d='M32 18 46 32 32 46 18 32Z'/></g></svg>`
)}")`;

export function Membership() {
  return (
    <section id="basvuru" className="relative overflow-hidden py-24" style={{ background: "radial-gradient(ellipse at 50% 0%, #4A0E17 0%, #380A11 70%)" }}>
      <div className="pointer-events-none absolute inset-0 opacity-[0.04]" style={{ backgroundImage: kilim, backgroundSize: "64px 64px" }} aria-hidden />
      <div className="relative mx-auto max-w-2xl px-5">
        <Reveal className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D4AF37]">Ön Başvuru</p>
          <h2 className="mt-3 font-display text-4xl font-bold text-[#FAF6F0] md:text-5xl">Ailemizde yerinizi alın.</h2>
          <p className="mt-4 text-lg text-[#FAF6F0]/80">Kısa formu doldurun; topluluk ekibimiz çalışma ve katılım detayları için sizinle iletişime geçsin.</p>
        </Reveal>
        <Reveal delay={0.1} className="mt-10"><ApplicationForm /></Reveal>
        <div className="mt-10 text-center"><BackToTop /></div>
      </div>
    </section>
  );
}
