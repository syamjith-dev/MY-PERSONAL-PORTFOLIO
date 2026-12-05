import { NextRequest, NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/auth";
import { deleteContactMessage, updateContactMessageRead } from "@/lib/storage";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { errorResponse } = await requireAdminSession(request);
  if (errorResponse) return errorResponse;

  const { id } = await context.params;
  const body = (await request.json().catch(() => null)) as {
    read?: boolean;
  } | null;

  const updated = await updateContactMessageRead(id, Boolean(body?.read));
  if (!updated) {
    return NextResponse.json({ error: "Message not found." }, { status: 404 });
  }

  return NextResponse.json({ message: updated });
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { errorResponse } = await requireAdminSession(request);
  if (errorResponse) return errorResponse;

  const { id } = await context.params;
  const deleted = await deleteContactMessage(id);
  if (!deleted) {
    return NextResponse.json({ error: "Message not found." }, { status: 404 });
  }

  return NextResponse.json({ deleted: true });
}
