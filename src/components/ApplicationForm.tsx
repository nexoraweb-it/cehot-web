"use client";
import { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { applicationSchema } from "@/lib/schema";
import { experienceLabels } from "@/lib/site";

type Values = { fullName: string; phone: string; email: string; age: string; experience: string; note: string };
const empty: Values = { fullName: "", phone: "", email: "", age: "", experience: "", note: "" };

function Field({ label, error, required, hint, children }: { label: string; error?: string; required?: boolean; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold">
        {label}
        {required && <span className="ml-0.5 text-crimson" aria-hidden="true"> *</span>}
        {hint && <span className="ml-1.5 text-xs font-normal text-stone-500">{hint}</span>}
      </span>
      {children}
      {error && <span role="alert" className="mt-1 flex items-center gap-1 text-sm text-crimson"><AlertCircle size={14} />{error}</span>}
    </label>
  );
}

export function ApplicationForm() {
  const [v, setV] = useState<Values>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [serverError, setServerError] = useState("");
  const [done, setDone] = useState(false);

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const val = e.target instanceof HTMLInputElement && e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setV((p) => ({ ...p, [k]: val }));
    setErrors((p) => ({ ...p, [k]: "" }));
  };
  const flat = (f: Record<string, string[] | undefined>) => Object.fromEntries(Object.entries(f).map(([k, m]) => [k, m?.[0] ?? ""]));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setServerError("");
    const r = applicationSchema.safeParse(v);
    if (!r.success) {
      const f = flat(r.error.flatten().fieldErrors);
      setErrors(f);
      const first = ["fullName", "phone", "age", "experience", "email", "note"].find((k) => f[k]);
      const el = first && (e.currentTarget as HTMLFormElement).elements.namedItem(first);
      if (el instanceof HTMLElement) el.focus();
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/apply", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(v) });
      const data = await res.json();
      if (data.ok) return setDone(true);
      if (data.fields) setErrors(flat(data.fields));
      setServerError(data.error || "Bir hata oluştu");
    } catch { setServerError("Bağlantı hatası. Lütfen tekrar deneyin."); }
    finally { setBusy(false); }
  }

  if (done) {
    return (
      <div role="status" className="rounded-3xl border-2 border-[#D4AF37]/60 bg-[#FAF6F0] p-10 text-center shadow-2xl">
        <CheckCircle2 className="mx-auto text-crimson" size={56} />
        <h3 className="mt-4 font-display text-2xl font-bold">Ön başvurunuz alındı.</h3>
        <p className="mt-3 text-ink-soft">Çalışma ve katılım detayları için topluluk ekibimiz sizinle iletişime geçecektir.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 rounded-3xl border-2 border-[#D4AF37]/60 bg-[#FAF6F0] p-6 shadow-2xl sm:grid-cols-2 sm:p-9">
      <div className="sm:col-span-2"><Field label="Ad Soyad" required error={errors.fullName}><input name="fullName" required aria-required="true" className="field" autoComplete="name" value={v.fullName} onChange={set("fullName")} placeholder="Ayşe Yılmaz" /></Field></div>
      <Field label="Telefon" required error={errors.phone}><input name="phone" required aria-required="true" className="field" type="tel" autoComplete="tel" value={v.phone} onChange={set("phone")} placeholder="05XX XXX XX XX" /></Field>
      <Field label="E-posta" hint="(opsiyonel)" error={errors.email}><input name="email" className="field" type="email" autoComplete="email" value={v.email} onChange={set("email")} placeholder="ornek@eposta.com" /></Field>
      <Field label="Yaş" required error={errors.age}><input name="age" required aria-required="true" className="field" type="number" min={5} max={90} value={v.age} onChange={set("age")} placeholder="25" /></Field>
      <Field label="Deneyim Seviyesi" required error={errors.experience}>
        <select name="experience" required aria-required="true" className="field" value={v.experience} onChange={set("experience")}>
          <option value="">Seçiniz</option>
          {Object.entries(experienceLabels).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
        </select>
      </Field>
      <div className="sm:col-span-2"><Field label="Not / Mesaj (isteğe bağlı)" error={errors.note}><textarea className="field min-h-24" maxLength={500} value={v.note} onChange={set("note")} placeholder="Bize iletmek istediğiniz bir şey var mı?" /></Field></div>
      {serverError && <p role="alert" className="flex items-center gap-2 text-crimson sm:col-span-2"><AlertCircle size={16} />{serverError}</p>}
      <button className="btn-gold sm:col-span-2" type="submit" disabled={busy}>
        {busy ? <Loader2 className="animate-spin" size={18} /> : <Send size={18} />} Aramıza Katıl
      </button>
      <p className="text-center text-sm text-ink/60 sm:col-span-2">Paylaştığınız bilgiler yalnızca topluluk iletişimi ve bilgilendirme amacıyla kullanılacaktır.</p>
    </form>
  );
}
