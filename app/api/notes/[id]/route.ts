import { NextRequest, NextResponse } from "next/server";
import { deleteNote, updateNote } from "@/lib/notes";

interface RouteContext {
  params: Promise<{
    id: string;
  }>;
}

export async function PUT(req: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const body = await req.json();
    const { title, content } = body ?? {};

    if (!title && !content) {
      return NextResponse.json(
        { message: "At least one of title or content must be provided" },
        { status: 400 },
      );
    }

    const updated = await updateNote(id, { title, content });

    if (!updated) {
      return NextResponse.json(
        { message: "Note not found" },
        { status: 404 },
      );
    }

    return NextResponse.json(updated);
  } catch (error) {
    console.error("PUT /api/notes/[id] error", error);
    return NextResponse.json(
      { message: "Failed to update note" },
      { status: 500 },
    );
  }
}

export async function DELETE(_req: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const ok = await deleteNote(id);

    if (!ok) {
      return NextResponse.json(
        { message: "Note not found" },
        { status: 404 },
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/notes/[id] error", error);
    return NextResponse.json(
      { message: "Failed to delete note" },
      { status: 500 },
    );
  }
}
