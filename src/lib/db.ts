import { promises as fs } from "fs";
import path from "path";
import { randomBytes } from "crypto";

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

// Hafif JSON deposu (tek sunuculu kurulum). Dosya yazılamayan ortamlarda veritabanına geçin.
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
      await writeAll([]);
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

export const newId = () => "CHT" + randomBytes(5).toString("hex").toUpperCase();

export const createApplication = (a: Application) =>
  locked(async () => {
    const rows = await readAll();
    rows.unshift(a);
    await writeAll(rows);
    return a;
  });

export const listApplications = async () => (await readAll()).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
