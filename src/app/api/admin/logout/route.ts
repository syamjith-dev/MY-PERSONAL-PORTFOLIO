import { NextRequest, NextResponse } from "next/server";
import { getClearSessionCookieConfig } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const response = NextResponse.json({ authenticated: false });
  response.cookies.set(getClearSessionCookieConfig(request));
  return response;
}
