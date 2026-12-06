import Image from "next/image";

// src verilmezse eski kareli logo.jpg kullanılır; şeffaf logo.png için contain + iç boşluk verilir.
export function Logo({ size = 44, src = "/images/logo.jpg", contain = false }: { size?: number; src?: string; contain?: boolean }) {
  return (
    <span className="inline-block shrink-0 overflow-hidden rounded-full border-2 border-[#D4AF37] bg-[#FAF6F0] shadow-md ring-1 ring-white/40" style={{ width: size, height: size }}>
      <Image src={src} alt="ÇEHOT logosu" width={size * 2} height={size * 2}
        className={contain ? "h-full w-full object-contain p-[7%]" : "h-full w-full object-cover"} priority />
    </span>
  );
}
