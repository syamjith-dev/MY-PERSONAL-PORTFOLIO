import { NextRequest, NextResponse } from "next/server";
import {
  checkLoginRateLimit,
  clearLoginFailures,
  createSessionToken,
  getClientIp,
  getSessionCookieConfig,
  recordLoginFailure,
  verifyAdminCredentials,
  verifyOrigin,
} from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    if (!verifyOrigin(request)) {
      return NextResponse.json(
        { error: "Forbidden: invalid request origin." },
        { status: 403 }
      );
    }

    const ip = getClientIp(request);
    const rateCheck = checkLoginRateLimit(ip);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          error: `Too many failed login attempts. Try again in ${rateCheck.retryAfterSeconds}s.`,
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(rateCheck.retryAfterSeconds ?? 900),
          },
        }
      );
    }

    const body = (await request.json().catch(() => null)) as {
      email?: string;
      password?: string;
    } | null;

    const email = typeof body?.email === "string" ? body.email : "";
    const password = typeof body?.password === "string" ? body.password : "";

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    const result = verifyAdminCredentials(email, password);
    if (!result.ok) {
      recordLoginFailure(ip);
      return NextResponse.json(
        { error: result.error || "Unauthorized." },
        { status: 401 }
      );
    }

    clearLoginFailures(ip);
    const token = createSessionToken(email.trim().toLowerCase(), "admin");
    const response = NextResponse.json({
      authenticated: true,
      email: email.trim().toLowerCase(),
      role: "admin",
    });
    response.cookies.set(getSessionCookieConfig(token, request));
    return response;
  } catch {
    return NextResponse.json(
      { error: "Authentication failed." },
      { status: 500 }
    );
  }
}
