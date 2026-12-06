import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { listApplications } from "@/lib/db";

export const dynamic = "force-dynamic";

const esc = (v: unknown) => {
  let s = String(v ?? "");
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // CSV/Excel formül enjeksiyonu koruması
  return `"${s.replace(/"/g, '""')}"`;
};

export async function GET() {
  if (!(await isAdmin())) return new NextResponse("Yetkisiz", { status: 401 });
  const rows = await listApplications();
  const head = ["Ref", "Ad Soyad", "Telefon", "E-posta", "Yaş", "Deneyim", "Not", "Başvuru Tarihi"];
  const lines = rows.map((r) => [r.id, r.fullName, r.phone, r.email, r.age, r.experience, r.note, r.createdAt].map(esc).join(","));
  return new NextResponse("\uFEFF" + [head.map(esc).join(","), ...lines].join("\r\n"), {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="cehot-basvurular.csv"' },
  });
}
