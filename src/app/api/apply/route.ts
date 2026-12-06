import { NextResponse } from "next/server";
import { applicationSchema } from "@/lib/schema";
import { createApplication, newId } from "@/lib/db";
import { notifyApplication } from "@/lib/telegram";

export const dynamic = "force-dynamic";

// Basit bellek-içi hız sınırı (IP başına 10 dk'da 8 istek).
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 600_000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 8;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (limited(ip)) return NextResponse.json({ ok: false, error: "Çok fazla deneme. Lütfen biraz sonra tekrar deneyin." }, { status: 429 });

  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ ok: false, error: "Geçersiz istek" }, { status: 400 }); }

  const parsed = applicationSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ ok: false, error: "Form doğrulanamadı", fields: parsed.error.flatten().fieldErrors }, { status: 422 });

  const d = parsed.data;
  const now = new Date().toISOString();
  try {
    const saved = await createApplication({ id: newId(), ...d, createdAt: now });
    // Bildirim hatası kaydı etkilemez (notifyApplication asla fırlatmaz). Sunucusuz ortamda yanıttan önce beklenir.
    await notifyApplication(saved);
    return NextResponse.json({ ok: true, id: saved.id }, { status: 201 });
  } catch (e) {
    console.error("Başvuru kaydedilemedi:", e);
    return NextResponse.json({ ok: false, error: "Başvuru kaydedilemedi. Lütfen tekrar deneyin." }, { status: 500 });
  }
}
