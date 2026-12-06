import type { Application } from "./db";
import { experienceLabels } from "./site";

// Token yalnızca ortam değişkeninden okunur (depoya asla yazmayın: depo herkese açık).
const token = () => (process.env.TELEGRAM_BOT_TOKEN || "").trim();

/** "123, 456" -> ["123","456"]; boş/tanımsız -> [] */
export const chatIds = () =>
  (process.env.TELEGRAM_CHAT_IDS || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

export const telegramConfigured = () => !!token();

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function sendMessage(chatId: string | number, text: string) {
  const t = token();
  if (!t) throw new Error("TELEGRAM_BOT_TOKEN tanımlı değil");
  const base = process.env.TELEGRAM_API_BASE || "https://api.telegram.org";
  const res = await fetch(`${base}/bot${t}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text, parse_mode: "HTML", disable_web_page_preview: true }),
    signal: AbortSignal.timeout(6000),
  });
  if (!res.ok) throw new Error(`Telegram ${res.status}`);
}

export function formatApplication(a: Application) {
  const when = new Date(a.createdAt).toLocaleString("tr-TR", { dateStyle: "medium", timeStyle: "short", timeZone: "Europe/Istanbul" });
  return [
    "🎭 <b>Yeni ÇEHOT Ön Başvurusu</b>",
    "",
    `👤 <b>Ad Soyad:</b> ${esc(a.fullName)}`,
    `📞 <b>Telefon:</b> ${esc(a.phone)}`,
    ...(a.email ? [`✉️ <b>E-posta:</b> ${esc(a.email)}`] : []),
    `🎂 <b>Yaş:</b> ${a.age}`,
    `💃 <b>Deneyim:</b> ${esc(experienceLabels[a.experience] ?? a.experience)}`,
    ...(a.note ? [`📝 <b>Not:</b> ${esc(a.note)}`] : []),
    "",
    `🔖 <b>Kod:</b> <code>${esc(a.id)}</code>`,
    `🕒 <b>Tarih:</b> ${esc(when)}`,
  ].join("\n");
}

/** Tüm Chat ID'lere gönderir. Asla fırlatmaz; yapılandırma yoksa sessizce atlar. */
export async function notifyApplication(a: Application) {
  const ids = chatIds();
  if (!telegramConfigured() || ids.length === 0) return;
  try {
    const text = formatApplication(a);
    const results = await Promise.allSettled(ids.map((id) => sendMessage(id, text)));
    results.forEach((r, i) => {
      if (r.status === "rejected") console.error(`Telegram bildirimi gönderilemedi (${ids[i]}):`, r.reason instanceof Error ? r.reason.message : r.reason);
    });
  } catch (e) {
    console.error("Telegram bildirimi hatası:", e);
  }
}

/* Webhook'a gelen son sohbetler (bellek içi; sunucusuz ortamda örnek başına, en iyi çaba). */
export interface SeenChat { chatId: number; type?: string; name: string; username?: string; text?: string; at: string }
const g = globalThis as unknown as { __cehotSeen?: SeenChat[] };
export const seenChats = () => (g.__cehotSeen ??= []);
export function rememberChat(c: SeenChat) {
  const list = seenChats();
  list.unshift(c);
  list.length = Math.min(list.length, 20);
}
