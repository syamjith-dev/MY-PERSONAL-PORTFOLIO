import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/auth";
import { getContactMessages } from "@/lib/storage";

export const dynamic = "force-dynamic";

export async function GET() {
  const { errorResponse } = await requireAdminSession();
  if (errorResponse) return errorResponse;

  const messages = await getContactMessages();
  return NextResponse.json({ messages });
}
