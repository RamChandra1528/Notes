import { NextRequest, NextResponse } from "next/server";
import { createNote, getAllNotes } from "@/lib/notes";

export async function GET() {
  try {
    const notes = await getAllNotes();
    const serialised = notes.map((note) => ({
      ...note,
      _id: note._id?.toString(),
    }));
    return NextResponse.json(serialised);
  } catch (error) {
    console.error("GET /api/notes error", error);
    return NextResponse.json(
      { message: "Failed to fetch notes" },
      { status: 500 },
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { title, content } = body ?? {};

    if (!title || !content) {
      return NextResponse.json(
        { message: "Title and content are required" },
        { status: 400 },
      );
    }

    const note = await createNote({ title, content });
    const serialised = {
      ...note,
      _id: note._id?.toString(),
    };
    return NextResponse.json(serialised, { status: 201 });
  } catch (error) {
    console.error("POST /api/notes error", error);
    return NextResponse.json(
      { message: "Failed to create note" },
      { status: 500 },
    );
  }
}
