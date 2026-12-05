import { NextRequest, NextResponse } from "next/server";
import { verifyOrigin } from "@/lib/auth";
import { validateContactInput } from "@/lib/validation";
import { saveContactMessage } from "@/lib/storage";

// Simple in-memory rate limiter (per server instance)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_LIMIT_MAX) {
    return true;
  }
  entry.count += 1;
  return false;
}

export async function POST(request: NextRequest) {
  try {
    if (!verifyOrigin(request)) {
      return NextResponse.json(
        { error: "Forbidden: invalid request origin." },
        { status: 403 }
      );
    }

    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          error:
            "Too many messages sent recently. Please wait a few minutes before trying again.",
        },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => null);
    const validation = validateContactInput(body);

    if (!validation.valid || !validation.data) {
      if (validation.error === "Spam detected.") {
        // Return 200 silently so bots don't retry
        return NextResponse.json({ success: true });
      }
      return NextResponse.json(
        { error: validation.error || "Invalid form data." },
        { status: 400 }
      );
    }

    const saved = await saveContactMessage(validation.data);

    // Optional configurable webhook for future freelancing integrations
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event: "portfolio_contact",
          ...saved,
        }),
      }).catch(() => {
        // Non-fatal if webhook fails; message is already saved
      });
    }

    return NextResponse.json(
      {
        success: true,
        message: "Thank you for reaching out. I will get back to you soon.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to send message right now. Please try again later." },
      { status: 500 }
    );
  }
}
