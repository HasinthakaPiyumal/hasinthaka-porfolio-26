import { NextResponse } from "next/server";
import {
  SESSION_COOKIE,
  SESSION_MAX_AGE,
  createSessionToken,
  getAdminPasswordHash,
  verifyPassword,
} from "@/lib/admin-auth";
import { getRedisClient } from "@/lib/data";

const MAX_ATTEMPTS = 10;
const WINDOW_SECONDS = 15 * 60;

/** Counts this attempt and reports whether the IP is over the limit. */
async function isRateLimited(key: string): Promise<boolean> {
  const redis = getRedisClient();
  if (!redis) return false;
  try {
    const [, attempts] = await redis
      .multi()
      .set(key, 0, { ex: WINDOW_SECONDS, nx: true })
      .incr(key)
      .exec<[unknown, number]>();
    return attempts > MAX_ATTEMPTS;
  } catch (err) {
    console.warn("Login rate limit unavailable:", err);
    return false;
  }
}

export async function POST(request: Request) {
  try {
    const { password } = await request.json();

    if (!password || typeof password !== "string") {
      return NextResponse.json({ success: false, message: "Password is required" }, { status: 400 });
    }

    const targetHash = getAdminPasswordHash();
    if (!targetHash) {
      return NextResponse.json(
        { success: false, message: "Set a private ADMIN_PASSWORD_HASH on the server to enable login" },
        { status: 503 }
      );
    }

    const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
    const attemptsKey = `admin_login_attempts:${ip}`;
    if (await isRateLimited(attemptsKey)) {
      return NextResponse.json(
        { success: false, message: "Too many attempts. Try again in 15 minutes." },
        { status: 429 }
      );
    }

    if (!verifyPassword(password.trim(), targetHash)) {
      return NextResponse.json({ success: false, message: "Invalid password" }, { status: 401 });
    }

    await getRedisClient()?.del(attemptsKey).catch(() => {});

    const response = NextResponse.json({ success: true, message: "Authenticated successfully" });
    response.cookies.set(SESSION_COOKIE, createSessionToken(targetHash), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: SESSION_MAX_AGE,
    });
    return response;
  } catch (error) {
    console.error("Login route error:", error);
    return NextResponse.json({ success: false, message: "Server error" }, { status: 500 });
  }
}
