import { promises as fs } from "fs";
import path from "path";
import { randomBytes } from "crypto";
import postgres from "postgres";

export interface Application {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  age: number;
  experience: "yok" | "baslangic" | "ileri";
  note: string;
  createdAt: string;
}

export const newId = () => "CHT" + randomBytes(5).toString("hex").toUpperCase();

// Depolama seçimi:
// - DATABASE_URL (veya Vercel/Neon entegrasyonunun POSTGRES_URL'i) varsa Postgres kullanılır (canlı / Vercel).
// - Yoksa data/registrations.json dosyasına yazılır (yerel geliştirme, kalıcı diskli sunucu).
const DB_URL = process.env.DATABASE_URL || process.env.POSTGRES_URL || "";

/* ----------------------------- Postgres ----------------------------- */

type Sql = ReturnType<typeof postgres>;
const g = globalThis as unknown as { __cehotSql?: Sql; __cehotSchema?: Promise<unknown> };

function sql(): Sql {
  // Sunucusuz ortamda her örnek tek bağlantı; prepare kapalı (Supabase/PgBouncer havuzlarıyla uyumlu).
  g.__cehotSql ??= postgres(DB_URL, { max: 1, prepare: false, idle_timeout: 20, connect_timeout: 10 });
  return g.__cehotSql;
}

function ensureSchema() {
  g.__cehotSchema ??= sql()`
    CREATE TABLE IF NOT EXISTS registrations (
      id          text PRIMARY KEY,
      full_name   text        NOT NULL,
      phone       text        NOT NULL,
      email       text        NOT NULL DEFAULT '',
      age         integer     NOT NULL,
      experience  text        NOT NULL,
      note        text        NOT NULL DEFAULT '',
      created_at  timestamptz NOT NULL DEFAULT now()
    )`.catch((e) => {
    g.__cehotSchema = undefined; // bir sonraki istekte yeniden dene
    throw e;
  });
  return g.__cehotSchema;
}

type Row = { id: string; full_name: string; phone: string; email: string; age: number; experience: Application["experience"]; note: string; created_at: Date };

const pg = {
  async create(a: Application) {
    await ensureSchema();
    await sql()`
      INSERT INTO registrations (id, full_name, phone, email, age, experience, note, created_at)
      VALUES (${a.id}, ${a.fullName}, ${a.phone}, ${a.email}, ${a.age}, ${a.experience}, ${a.note}, ${a.createdAt})`;
    return a;
  },
  async list(): Promise<Application[]> {
    await ensureSchema();
    const rows = await sql()<Row[]>`SELECT * FROM registrations ORDER BY created_at DESC`;
    return rows.map((r) => ({
      id: r.id,
      fullName: r.full_name,
      phone: r.phone,
      email: r.email,
      age: r.age,
      experience: r.experience,
      note: r.note,
      createdAt: new Date(r.created_at).toISOString(),
    }));
  },
};

/* ---------------------------- JSON dosyası ---------------------------- */

const FILE = path.join(process.env.DATA_DIR || path.join(process.cwd(), "data"), "registrations.json");
let queue: Promise<unknown> = Promise.resolve();

function locked<T>(fn: () => Promise<T>): Promise<T> {
  const run = queue.then(fn, fn);
  queue = run.catch(() => undefined);
  return run;
}

async function writeAll(rows: Application[]) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  const tmp = FILE + ".tmp";
  await fs.writeFile(tmp, JSON.stringify(rows, null, 2), "utf8");
  await fs.rename(tmp, FILE);
}

// Dosya yoksa oluşturur ([]); bozuksa yedekleyip [] ile devam eder.
async function readAll(): Promise<Application[]> {
  let raw: string;
  try {
    raw = await fs.readFile(FILE, "utf8");
  } catch (e: unknown) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT") {
      await writeAll([]).catch(() => undefined); // salt-okunur diskte listeleme yine de çalışsın
      return [];
    }
    console.error("registrations.json okunamadı, yedekleniyor:", e);
    return backupAndReset();
  }
  try {
    const data = JSON.parse(raw.replace(/^﻿/, ""));
    if (!Array.isArray(data)) throw new Error("JSON dizi değil");
    return data as Application[];
  } catch (e) {
    console.error("registrations.json bozuk, yedekleniyor:", e);
    return backupAndReset();
  }
}

async function backupAndReset(): Promise<Application[]> {
  try {
    await fs.copyFile(FILE, `${FILE}.corrupt-${Date.now()}.bak`);
  } catch {
    /* yedeklenemedi; yine de devam */
  }
  await writeAll([]);
  return [];
}

const file = {
  create: (a: Application) =>
    locked(async () => {
      const rows = await readAll();
      rows.unshift(a);
      await writeAll(rows);
      return a;
    }),
  list: async () => (await readAll()).sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
};

/* ------------------------------- Dışa açık ------------------------------- */

const store = DB_URL ? pg : file;

if (!DB_URL && process.env.VERCEL) {
  console.error("DATABASE_URL tanımlı değil: Vercel'de dosyaya yazılamaz, başvurular kaydedilemeyecek.");
}

export const createApplication = (a: Application) => store.create(a);
export const listApplications = () => store.list();
