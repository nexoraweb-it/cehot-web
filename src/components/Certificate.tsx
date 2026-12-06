import Image from "next/image";

const ALT = "LÖSEV Yaşam Sertifikası: Lösemili Çocuklar Vakfı'nın ÇEHOT'a teşekkür belgesi";

export function Certificate() {
  return (
    <figure className="mx-auto w-[92%] max-w-[37.5rem] sm:w-full">
      <div className="rounded-2xl border border-gold/60 bg-cream/5 p-2 shadow-2xl shadow-black/40 ring-1 ring-cream/10 sm:p-3">
        <Image src="/images/losev.jpg" alt={ALT} width={1034} height={765} sizes="(min-width: 768px) 600px, 92vw"
          className="h-auto w-full rounded-lg" />
      </div>
      <figcaption className="mt-3 text-center text-sm text-cream/60">LÖSEV Yaşam Sertifikası</figcaption>
    </figure>
  );
}
