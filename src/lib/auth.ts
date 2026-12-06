import crypto from "node:crypto";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

const SESSION_COOKIE_NAME = "syamjith_admin_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

export type UserRole = "admin";

export interface SessionPayload {
  email: string;
  role: UserRole;
  iat: number;
  exp: number;
}

// In-memory brute-force protection for admin login
const loginAttempts = new Map<
  string,
  { count: number; resetAt: number }
>();
const MAX_LOGIN_ATTEMPTS = 5;
const LOGIN_WINDOW_MS = 15 * 60 * 1000;

export function getClientIp(request: NextRequest): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

export function checkLoginRateLimit(ip: string): {
  allowed: boolean;
  retryAfterSeconds?: number;
} {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry || now > entry.resetAt) {
    return { allowed: true };
  }
  if (entry.count >= MAX_LOGIN_ATTEMPTS) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
    };
  }
  return { allowed: true };
}

export function recordLoginFailure(ip: string): void {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry || now > entry.resetAt) {
    loginAttempts.set(ip, { count: 1, resetAt: now + LOGIN_WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

export function clearLoginFailures(ip: string): void {
  loginAttempts.delete(ip);
}

function getAuthSecret(): string {
  const secret = process.env.AUTH_SECRET;
  if (secret && secret.length >= 16) {
    return secret;
  }
  if (process.env.NODE_ENV === "production") {
    throw new Error("AUTH_SECRET environment variable must be set in production.");
  }
  return "dev-ephemeral-secret-change-in-production";
}

function signPayload(encodedPayload: string): string {
  return crypto
    .createHmac("sha256", getAuthSecret())
    .update(encodedPayload)
    .digest("base64url");
}

export function createSessionToken(email: string, role: UserRole = "admin"): string {
  const now = Date.now();
  const payload: SessionPayload = {
    email,
    role,
    iat: now,
    exp: now + SESSION_MAX_AGE_SECONDS * 1000,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const signature = signPayload(encodedPayload);
  return `${encodedPayload}.${signature}`;
}

export function verifySessionToken(
  token: string | undefined
): SessionPayload | null {
  if (!token || !token.includes(".")) return null;
  const [encodedPayload, signature] = token.split(".");
  if (!encodedPayload || !signature) return null;

  const expectedSignature = signPayload(encodedPayload);
  const sigBuf = Buffer.from(signature);
  const expectedBuf = Buffer.from(expectedSignature);

  if (sigBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(encodedPayload, "base64url").toString("utf8")
    ) as SessionPayload;
    if (
      !parsed.email ||
      parsed.role !== "admin" ||
      typeof parsed.exp !== "number"
    ) {
      return null;
    }
    if (Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

function verifyScryptHash(password: string, storedHash: string): boolean {
  const [salt, keyHex] = storedHash.split(":");
  if (!salt || !keyHex) return false;
  try {
    const derived = crypto.scryptSync(password, salt, 64);
    const keyBuf = Buffer.from(keyHex, "hex");
    if (derived.length !== keyBuf.length) return false;
    return crypto.timingSafeEqual(derived, keyBuf);
  } catch {
    return false;
  }
}

function cleanEnvValue(value: string | undefined): string {
  if (!value) return "";
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

export function verifyAdminCredentials(
  email: string,
  password: string
): {
  ok: boolean;
  error?: string;
} {
  const configuredEmail =
    cleanEnvValue(process.env.ADMIN_EMAIL) || "syamjithLoq@mail.com";
  const configuredHash = cleanEnvValue(process.env.ADMIN_PASSWORD_HASH);
  const configuredPassword = cleanEnvValue(process.env.ADMIN_PASSWORD);

  if (!configuredHash && !configuredPassword) {
    return {
      ok: false,
      error:
        "Admin authentication is not configured. Set ADMIN_PASSWORD or ADMIN_PASSWORD_HASH in environment variables.",
    };
  }

  const emailMatches =
    email.trim().toLowerCase() === configuredEmail.trim().toLowerCase();

  let passwordMatches = false;
  if (configuredHash && configuredHash.includes(":")) {
    passwordMatches = verifyScryptHash(password, configuredHash);
  }
  if (!passwordMatches && configuredPassword) {
    const inputPassBuf = Buffer.from(password);
    const expectedPassBuf = Buffer.from(configuredPassword);
    passwordMatches =
      inputPassBuf.length === expectedPassBuf.length &&
      crypto.timingSafeEqual(inputPassBuf, expectedPassBuf);
  }

  if (!emailMatches || !passwordMatches) {
    return { ok: false, error: "Invalid email or password." };
  }

  return { ok: true };
}

export async function getAdminSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

/**
 * Verifies Origin/Referer on state-changing requests to prevent CSRF.
 */
export function verifyOrigin(request: NextRequest): boolean {
  const method = request.method.toUpperCase();
  if (method === "GET" || method === "HEAD" || method === "OPTIONS") {
    return true;
  }

  const host = request.headers.get("host");
  if (!host) return false;

  const origin = request.headers.get("origin");
  if (origin) {
    try {
      return new URL(origin).host === host;
    } catch {
      return false;
    }
  }

  const referer = request.headers.get("referer");
  if (referer) {
    try {
      return new URL(referer).host === host;
    } catch {
      return false;
    }
  }

  // Allow server-to-server / curl in non-browser dev if no Origin/Referer
  return process.env.NODE_ENV !== "production";
}

/**
 * Enforces both authentication and admin role authorization for API routes.
 */
export async function requireAdminSession(request?: NextRequest): Promise<{
  session: SessionPayload | null;
  errorResponse: NextResponse | null;
}> {
  if (request && !verifyOrigin(request)) {
    return {
      session: null,
      errorResponse: NextResponse.json(
        { error: "Forbidden: invalid request origin." },
        { status: 403 }
      ),
    };
  }

  const session = await getAdminSession();
  if (!session) {
    return {
      session: null,
      errorResponse: NextResponse.json(
        { error: "Unauthorized: authentication required." },
        { status: 401 }
      ),
    };
  }

  if (session.role !== "admin") {
    return {
      session: null,
      errorResponse: NextResponse.json(
        { error: "Forbidden: admin role required." },
        { status: 403 }
      ),
    };
  }

  return { session, errorResponse: null };
}

export function isHttpsRequest(request?: NextRequest): boolean {
  if (!request) return process.env.NODE_ENV === "production";
  const forwardedProto = request.headers.get("x-forwarded-proto");
  if (forwardedProto) {
    return forwardedProto.split(",")[0].trim() === "https";
  }
  return request.nextUrl.protocol === "https:";
}

export function getSessionCookieConfig(token: string, request?: NextRequest) {
  return {
    name: SESSION_COOKIE_NAME,
    value: token,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: isHttpsRequest(request),
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  };
}

export function getClearSessionCookieConfig(request?: NextRequest) {
  return {
    name: SESSION_COOKIE_NAME,
    value: "",
    httpOnly: true,
    sameSite: "lax" as const,
    secure: isHttpsRequest(request),
    path: "/",
    maxAge: 0,
  };
}
