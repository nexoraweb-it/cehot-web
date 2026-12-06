import { NextResponse } from "next/server";
import { ADMIN_COOKIE } from "@/lib/auth";
const baseUrl = (o: string) => (process.env.NEXT_PUBLIC_SITE_URL || o).replace(/\/+$/, "");

export async function POST(req: Request) {
  const res = NextResponse.redirect(`${baseUrl(new URL(req.url).origin)}/admin`, 303);
  res.cookies.delete(ADMIN_COOKIE);
  return res;
}
