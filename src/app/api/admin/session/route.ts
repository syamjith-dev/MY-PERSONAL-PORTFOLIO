import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const { session, errorResponse } = await requireAdminSession();
  if (errorResponse || !session) return errorResponse!;

  return NextResponse.json({
    authenticated: true,
    email: session.email,
    role: session.role,
    expiresAt: session.exp,
  });
}
