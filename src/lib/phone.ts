// WhatsApp (wa.me) için yalnızca rakamlı, ülke kodlu numara üretir. Türkiye varsayılır.
export function waNumber(raw: string): string {
  let d = raw.replace(/\D/g, "");
  if (d.startsWith("00")) d = d.slice(2);
  else if (d.startsWith("0")) d = "90" + d.slice(1);
  else if (d.length === 10) d = "90" + d;
  return d;
}

// Admin panelinden başvurana yazarken mesaj kutusuna hazır gelen metin.
const WA_MESSAGE = [
  "ÇEHOT’a gösterdiğiniz ilginiz ve katılım başvurunuz için teşekkür ederiz.",
  "Grubumuza katılımınız için başvurunuza en yakın sürede cevap verilecektir. Öğrenmek istediğiniz başka bir konu varsa yardımcı olmaya hazırız.",
].join("\n");

export const waLink = (raw: string) => `https://wa.me/${waNumber(raw)}?text=${encodeURIComponent(WA_MESSAGE)}`;
