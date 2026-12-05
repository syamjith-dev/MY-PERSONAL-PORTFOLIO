import { NextRequest, NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/auth";
import { updatePortfolioSettings } from "@/lib/storage";
import { sanitizeText } from "@/lib/validation";

export async function PATCH(request: NextRequest) {
  const { errorResponse } = await requireAdminSession(request);
  if (errorResponse) return errorResponse;

  const body = (await request.json().catch(() => null)) as Record<
    string,
    unknown
  > | null;

  if (!body) {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }

  const updates: Record<string, string> = {};
  if (body.heroHeadline !== undefined)
    updates.heroHeadline = sanitizeText(body.heroHeadline, 180);
  if (body.heroTagline !== undefined)
    updates.heroTagline = sanitizeText(body.heroTagline, 400);
  if (body.aboutHeadline !== undefined)
    updates.aboutHeadline = sanitizeText(body.aboutHeadline, 180);
  if (body.aboutBio !== undefined)
    updates.aboutBio = sanitizeText(body.aboutBio, 1200);
  if (body.availabilityText !== undefined)
    updates.availabilityText = sanitizeText(body.availabilityText, 120);
  if (body.contactEmail !== undefined)
    updates.contactEmail = sanitizeText(body.contactEmail, 160);
  if (body.contactPhone !== undefined)
    updates.contactPhone = sanitizeText(body.contactPhone, 40);
  if (body.location !== undefined)
    updates.location = sanitizeText(body.location, 120);

  const settings = await updatePortfolioSettings(updates);
  return NextResponse.json({ settings });
}
