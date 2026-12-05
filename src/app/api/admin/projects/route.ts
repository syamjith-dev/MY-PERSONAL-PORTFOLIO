import { NextRequest, NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/auth";
import { createProject, getPortfolioData } from "@/lib/storage";
import { validateProjectInput } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET() {
  const { errorResponse } = await requireAdminSession();
  if (errorResponse) return errorResponse;

  const data = await getPortfolioData({ includeUnpublished: true });
  return NextResponse.json(data);
}

export async function POST(request: NextRequest) {
  const { errorResponse } = await requireAdminSession(request);
  if (errorResponse) return errorResponse;

  const body = await request.json().catch(() => null);
  const validation = validateProjectInput(body);
  if (!validation.valid || !validation.data) {
    return NextResponse.json(
      { error: validation.error || "Invalid project data." },
      { status: 400 }
    );
  }

  const project = await createProject(validation.data);
  return NextResponse.json({ project }, { status: 201 });
}
