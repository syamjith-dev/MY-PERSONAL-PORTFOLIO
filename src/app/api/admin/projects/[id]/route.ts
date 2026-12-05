import { NextRequest, NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/auth";
import { deleteProject, updateProject } from "@/lib/storage";
import { isValidHttpUrl, sanitizeText } from "@/lib/validation";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { errorResponse } = await requireAdminSession(request);
  if (errorResponse) return errorResponse;

  const { id } = await context.params;
  const body = (await request.json().catch(() => null)) as Record<
    string,
    unknown
  > | null;

  if (!body) {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }

  const updates: Record<string, unknown> = {};
  if (body.title !== undefined) updates.title = sanitizeText(body.title, 120);
  if (body.category !== undefined)
    updates.category = sanitizeText(body.category, 60);
  if (body.description !== undefined)
    updates.description = sanitizeText(body.description, 1000);
  if (body.image !== undefined) {
    const img = sanitizeText(body.image, 500);
    if (!isValidHttpUrl(img)) {
      return NextResponse.json({ error: "Invalid image URL." }, { status: 400 });
    }
    updates.image = img;
  }
  if (body.liveLink !== undefined) {
    const live = sanitizeText(body.liveLink, 500);
    if (!isValidHttpUrl(live)) {
      return NextResponse.json(
        { error: "Invalid live demo URL." },
        { status: 400 }
      );
    }
    updates.liveLink = live;
  }
  if (body.githubLink !== undefined) {
    const gh = sanitizeText(body.githubLink, 500);
    if (!isValidHttpUrl(gh)) {
      return NextResponse.json(
        { error: "Invalid GitHub URL." },
        { status: 400 }
      );
    }
    updates.githubLink = gh;
  }
  if (body.published !== undefined) {
    updates.published = Boolean(body.published);
  }
  if (Array.isArray(body.technologies)) {
    updates.technologies = body.technologies
      .map((t) => sanitizeText(t, 40))
      .filter(Boolean)
      .slice(0, 15);
  } else if (typeof body.technologies === "string") {
    updates.technologies = body.technologies
      .split(",")
      .map((t) => sanitizeText(t, 40))
      .filter(Boolean)
      .slice(0, 15);
  }

  const updated = await updateProject(id, updates);
  if (!updated) {
    return NextResponse.json({ error: "Project not found." }, { status: 404 });
  }

  return NextResponse.json({ project: updated });
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { errorResponse } = await requireAdminSession(request);
  if (errorResponse) return errorResponse;

  const { id } = await context.params;
  const deleted = await deleteProject(id);
  if (!deleted) {
    return NextResponse.json({ error: "Project not found." }, { status: 404 });
  }

  return NextResponse.json({ deleted: true });
}
