import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { rememberChat, seenChats, sendMessage, telegramConfigured } from "@/lib/telegram";

export const dynamic = "force-dynamic";

interface Update {
  message?: {
    text?: string;
    chat?: { id?: number; type?: string; title?: string; first_name?: string; last_name?: string; username?: string };
    from?: { first_name?: string; last_name?: string; username?: string };
  };
}

// Telegram'dan gelen güncellemeler. Her zaman 200 döner ki Telegram aynı güncellemeyi tekrar tekrar göndermesin.
export async function POST(req: Request) {
  const secret = process.env.TELEGRAM_WEBHOOK_SECRET;
  if (secret && req.headers.get("x-telegram-bot-api-secret-token") !== secret) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  let update: Update;
  try { update = await req.json(); } catch { return NextResponse.json({ ok: true }); }

  const chat = update.message?.chat;
  if (chat?.id === undefined || chat.id === null) return NextResponse.json({ ok: true });

  const from = update.message?.from;
  const name = [chat.first_name ?? from?.first_name, chat.last_name ?? from?.last_name].filter(Boolean).join(" ") || chat.title || "";
  rememberChat({ chatId: chat.id, type: chat.type, name, username: chat.username ?? from?.username, text: update.message?.text?.slice(0, 80), at: new Date().toISOString() });

  if (telegramConfigured()) {
    try {
      await sendMessage(chat.id, `Merhaba! Chat ID numaran: ${chat.id}\nBu numarayı sisteme ekleyerek ÇEHOT ön başvuru bildirimlerini alabilirsin.`);
    } catch (e) {
      console.error("Telegram yanıtı gönderilemedi:", e instanceof Error ? e.message : e);
    }
  }
  return NextResponse.json({ ok: true });
}

// Hızlı kontrol: son mesaj atan sohbetler. Kişisel veri içerdiği için yalnızca admin oturumuyla.
export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ ok: false, error: "Yetkisiz" }, { status: 401 });
  const chats = seenChats();
  return NextResponse.json({ ok: true, count: chats.length, chats });
}
