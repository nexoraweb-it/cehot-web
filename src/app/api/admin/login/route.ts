import { NextResponse } from "next/server";
import { ADMIN_COOKIE, checkPassword, makeSession, sessionMaxAge } from "@/lib/auth";
const baseUrl = (o: string) => (process.env.NEXT_PUBLIC_SITE_URL || o).replace(/\/+$/, "");

const fails = new Map<string, { n: number; until: number }>();

export async function POST(req: Request) {
  const origin = baseUrl(new URL(req.url).origin);
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  const f = fails.get(ip);
  if (f && f.until > Date.now() && f.n >= 5) return NextResponse.redirect(`${origin}/admin?hata=bekle`, 303);

  const pw = String((await req.formData()).get("password") || "");
  if (!checkPassword(pw)) {
    fails.set(ip, { n: (f?.n || 0) + 1, until: Date.now() + 5 * 60_000 });
    return NextResponse.redirect(`${origin}/admin?hata=1`, 303);
  }
  fails.delete(ip);
  const res = NextResponse.redirect(`${origin}/admin`, 303);
  res.cookies.set(ADMIN_COOKIE, makeSession(), { httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production", path: "/", maxAge: sessionMaxAge });
  return res;
}
