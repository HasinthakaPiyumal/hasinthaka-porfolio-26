import crypto from "crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export const SESSION_COOKIE = "admin_session";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

// SHA-256 of "admin". It is public in this repository, so it only works in development.
const DEV_PASSWORD_HASH = "8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918";

/** Returns null when no safe password is configured; admin access is then closed. */
export function getAdminPasswordHash(): string | null {
  const hash = process.env.ADMIN_PASSWORD_HASH?.trim().toLowerCase();
  if (process.env.NODE_ENV !== "production") return hash || DEV_PASSWORD_HASH;
  return hash && /^[0-9a-f]{64}$/.test(hash) && hash !== DEV_PASSWORD_HASH ? hash : null;
}

function safeCompare(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  return bufA.length === bufB.length && crypto.timingSafeEqual(bufA, bufB);
}

export function verifyPassword(password: string, targetHash: string): boolean {
  return safeCompare(crypto.createHash("sha256").update(password).digest("hex"), targetHash);
}

// Keyed by server-only values, so changing the password also signs out every session.
function sign(payload: string, passwordHash: string): string {
  const storeToken = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || "";
  return crypto
    .createHmac("sha256", `admin-session:${passwordHash}:${storeToken}`)
    .update(payload)
    .digest("hex");
}

export function createSessionToken(passwordHash: string): string {
  const expiresAt = String(Date.now() + SESSION_MAX_AGE * 1000);
  return `${expiresAt}.${sign(expiresAt, passwordHash)}`;
}

export async function isAdmin(): Promise<boolean> {
  const passwordHash = getAdminPasswordHash();
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!passwordHash || !token) return false;

  const [expiresAt, signature, ...rest] = token.split(".");
  if (!expiresAt || !signature || rest.length > 0) return false;
  return safeCompare(signature, sign(expiresAt, passwordHash)) && Number(expiresAt) > Date.now();
}

/** Call first in every admin route: returns a 401 response unless the caller is signed in. */
export async function requireAdmin(): Promise<NextResponse | null> {
  if (await isAdmin()) return null;
  return NextResponse.json(
    { success: false, error: "Unauthorized" },
    { status: 401, headers: { "Cache-Control": "no-store" } }
  );
}
