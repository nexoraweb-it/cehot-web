// WhatsApp (wa.me) için yalnızca rakamlı, ülke kodlu numara üretir. Türkiye varsayılır.
export function waNumber(raw: string): string {
  let d = raw.replace(/\D/g, "");
  if (d.startsWith("00")) d = d.slice(2);
  else if (d.startsWith("0")) d = "90" + d.slice(1);
  else if (d.length === 10) d = "90" + d;
  return d;
}
