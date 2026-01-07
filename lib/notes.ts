import { ObjectId } from "mongodb";
import { getNotesCollection, Note } from "./mongodb";

export async function getAllNotes(): Promise<Note[]> {
  const collection = await getNotesCollection();
  const notes = await collection
    .find({})
    .sort({ createdAt: -1 })
    .toArray();
  return notes;
}

export interface CreateNoteInput {
  title: string;
  content: string;
}

export async function createNote(input: CreateNoteInput): Promise<Note> {
  const collection = await getNotesCollection();
  const now = new Date();
  const _id = new ObjectId().toHexString();
  const doc: Note = {
    _id,
    title: input.title,
    content: input.content,
    createdAt: now,
  };

  await collection.insertOne(doc);
  return doc;
}

export interface UpdateNoteInput {
  title?: string;
  content?: string;
}

export async function updateNote(
  id: string,
  input: UpdateNoteInput,
): Promise<Note | null> {
  const collection = await getNotesCollection();

  const update: Partial<Note> = {};
  if (typeof input.title === "string") update.title = input.title;
  if (typeof input.content === "string") update.content = input.content;

  const result = await collection.findOneAndUpdate(
    { _id: id },
    { $set: update },
    { returnDocument: "after" },
  );

  return result.value ?? null;
}

export async function deleteNote(id: string): Promise<boolean> {
  const collection = await getNotesCollection();
  const result = await collection.deleteOne({ _id: id });
  return result.deletedCount === 1;
}
