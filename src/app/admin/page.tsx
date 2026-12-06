import { ArrowLeft, Download, LogOut } from "lucide-react";
import { adminConfigured, isAdmin } from "@/lib/auth";
import { listApplications } from "@/lib/db";
import { experienceLabels } from "@/lib/site";
import { waNumber } from "@/lib/phone";

export const dynamic = "force-dynamic";
export const metadata = { title: "Yönetim — ÇEHOT", robots: { index: false, follow: false } };

const fmt = (d: string) => new Date(d).toLocaleString("tr-TR", { dateStyle: "short", timeStyle: "short" });

export default async function Admin({ searchParams }: { searchParams: Promise<{ hata?: string; q?: string }> }) {
  const sp = await searchParams;

  if (!(await isAdmin())) {
    return (
      <main className="grid min-h-screen place-items-center bg-cream-deep px-4">
        <form method="POST" action="/api/admin/login" className="w-full max-w-sm space-y-4 rounded-3xl bg-white p-8 shadow-warm">
          <h1 className="font-display text-2xl font-bold">ÇEHOT Yönetim</h1>
          {!adminConfigured() ? (
            <p className="text-sm text-crimson">ADMIN_PASSWORD ve SESSION_SECRET ortam değişkenleri tanımlanmadan giriş kapalıdır.</p>
          ) : (
            <>
              <input className="field" type="password" name="password" placeholder="Parola" autoFocus required />
              {sp.hata === "1" && <p role="alert" className="text-sm text-crimson">Parola hatalı.</p>}
              {sp.hata === "bekle" && <p role="alert" className="text-sm text-crimson">Çok fazla deneme. 5 dakika sonra tekrar deneyin.</p>}
              <button className="btn-gold w-full">Giriş</button>
            </>
          )}
        </form>
      </main>
    );
  }

  const all = await listApplications();
  const q = (sp.q || "").toLowerCase().trim();
  const rows = all.filter((r) => !q || [r.fullName, r.email ?? "", r.phone, r.id, r.note].some((x) => x.toLowerCase().includes(q)));

  return (
    <main className="mx-auto max-w-7xl px-5 py-10">
      <h1 className="font-display text-3xl font-bold">Ön Başvurular <span className="text-lg text-ink/50">({all.length})</span></h1>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <form className="flex flex-wrap items-center gap-3">
          <input className="field !w-72" name="q" defaultValue={sp.q} placeholder="İsim, e-posta, telefon, not…" />
          <button className="btn-gold !py-2.5">Ara</button>
        </form>
        <div className="flex flex-wrap items-center gap-3">
          <a href="/" className="inline-flex items-center gap-2 rounded-full border border-gold-dark/50 bg-gold/15 px-4 py-2 text-sm font-semibold text-ink hover:bg-gold/30"><ArrowLeft size={16} />Ana Sayfa</a>
          <a href="/api/admin/export" className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-4 py-2 text-sm font-semibold hover:bg-ink/5"><Download size={16} />CSV</a>
          <form method="POST" action="/api/admin/logout"><button className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-cream"><LogOut size={16} />Çıkış</button></form>
        </div>
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-sm">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="bg-ink text-cream">
            <tr>{["Başvuru Tarihi", "Ad Soyad", "İletişim", "Yaş", "Deneyim", "Not"].map((h) => <th key={h} className="whitespace-nowrap px-4 py-3 font-semibold">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-ink/10">
            {rows.length === 0 && <tr><td colSpan={6} className="px-4 py-10 text-center text-ink/50">Başvuru bulunamadı.</td></tr>}
            {rows.map((r) => (
              <tr key={r.id} className="align-top">
                <td className="whitespace-nowrap px-4 py-3">
                  <div className="font-medium">{fmt(r.createdAt)}</div>
                  <div className="mt-0.5 font-mono text-xs text-ink/50">{r.id}</div>
                </td>
                <td className="px-4 py-3 font-semibold">{r.fullName}</td>
                <td className="whitespace-nowrap px-4 py-3">
                  <div>
                    <a href={`https://wa.me/${waNumber(r.phone)}`} target="_blank" rel="noopener noreferrer" title="WhatsApp'ta aç"
                      className="underline decoration-ink/30 underline-offset-2 transition hover:text-[#128C7E] hover:decoration-[#128C7E]">{r.phone}</a>
                  </div>
                  {r.email && <div className="mt-0.5 text-ink/60">{r.email}</div>}
                </td>
                <td className="whitespace-nowrap px-4 py-3">{r.age}</td>
                <td className="whitespace-nowrap px-4 py-3">{experienceLabels[r.experience]}</td>
                <td className="min-w-[14rem] max-w-sm break-words px-4 py-3 text-ink/70">{r.note || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
