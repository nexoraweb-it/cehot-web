import { createHash, createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "cehot_admin";
const TTL_MS = 1000 * 60 * 60 * 8;

const dev = process.env.NODE_ENV !== "production";
const secret = () => process.env.SESSION_SECRET || (dev ? "dev-only-secret" : "");
const adminPassword = () => process.env.ADMIN_PASSWORD || "";

export const adminConfigured = () => !!adminPassword() && !!secret();

const sign = (v: string) => createHmac("sha256", secret()).update(v).digest("hex");
const sha = (v: string) => createHash("sha256").update(v).digest();

export function checkPassword(input: string) {
  if (!adminConfigured()) return false;
  return timingSafeEqual(sha(input), sha(adminPassword()));
}

export function makeSession() {
  const exp = String(Date.now() + TTL_MS);
  return `${exp}.${sign(exp)}`;
}

export function verifySession(token?: string) {
  if (!token || !adminConfigured()) return false;
  const [exp, sig] = token.split(".");
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  const a = Buffer.from(sig), b = Buffer.from(sign(exp));
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function isAdmin() {
  return verifySession((await cookies()).get(ADMIN_COOKIE)?.value);
}
export const sessionMaxAge = TTL_MS / 1000;
