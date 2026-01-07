"use client";

import { useEffect, useState } from "react";

type Note = {
  _id: string;
  title: string;
  content: string;
  createdAt: string;
};

interface NoteFormState {
  title: string;
  content: string;
}

export function NotesUI() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState<NoteFormState>({ title: "", content: "" });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function fetchNotes() {
    try {
      setLoading(true);
      const res = await fetch("/api/notes");
      if (!res.ok) {
        throw new Error("Failed to load notes");
      }
      const data: Note[] = await res.json();
      setNotes(data);
      setError(null);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to load notes";
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchNotes();
  }, []);

  function resetForm() {
    setForm({ title: "", content: "" });
    setEditingId(null);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) {
      setError("Title and content are required.");
      return;
    }

    setSubmitting(true);
    try {
      const payload = { title: form.title.trim(), content: form.content.trim() };
      let res: Response;

      if (editingId) {
        res = await fetch(`/api/notes/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } else {
        res = await fetch("/api/notes", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || "Request failed");
      }

      await fetchNotes();
      resetForm();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to submit note";
      setError(message);
    } finally {
      setSubmitting(false);
    }
  }

  function handleEdit(note: Note) {
    const id = note._id;
    setEditingId(id ?? "");
    setForm({ title: note.title, content: note.content });
  }

  async function handleDelete(id: string) {
    if (!confirm("Are you sure you want to delete this note?")) return;

    try {
      const res = await fetch(`/api/notes/${id}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || "Failed to delete note");
      }
      await fetchNotes();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to delete note";
      setError(message);
    }
  }

  return (
    <div className="space-y-8">
      <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="mb-4 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
          {editingId ? "Edit note" : "Create a new note"}
        </h2>
        {error && (
          <p className="mb-3 text-sm text-red-600 dark:text-red-400">{error}</p>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-200">
              Title
            </label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm outline-none ring-0 transition focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-950/40 dark:text-zinc-50 dark:focus:border-zinc-200 dark:focus:ring-zinc-200/20"
              placeholder="Note title"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-200">
              Content
            </label>
            <textarea
              value={form.content}
              onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
              className="min-h-[120px] w-full resize-y rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm outline-none ring-0 transition focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-950/40 dark:text-zinc-50 dark:focus:border-zinc-200 dark:focus:ring-zinc-200/20"
              placeholder="Write your note here..."
            />
          </div>
          <div className="flex items-center gap-3">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              {submitting
                ? editingId
                  ? "Saving..."
                  : "Creating..."
                : editingId
                  ? "Save changes"
                  : "Create note"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="text-sm font-medium text-zinc-600 underline-offset-2 hover:underline dark:text-zinc-300"
              >
                Cancel edit
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            Notes
          </h2>
          {loading && (
            <span className="text-xs text-zinc-500 dark:text-zinc-400">
              Loading...
            </span>
          )}
        </div>
        {notes.length === 0 && !loading ? (
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            No notes yet. Create your first note above.
          </p>
        ) : (
          <ul className="grid gap-4 md:grid-cols-2">
            {notes.map((note) => {
              const id = note._id;
              const createdAt = new Date(note.createdAt).toLocaleString();
              return (
                <li
                  key={id}
                  className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
                >
                  <div className="space-y-2">
                    <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                      {note.title}
                    </h3>
                    <p className="line-clamp-4 text-sm text-zinc-600 dark:text-zinc-300">
                      {note.content}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                    <span>{createdAt}</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleEdit(note)}
                        className="rounded-full border border-zinc-300 px-3 py-1 text-xs font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-600 dark:text-zinc-200 dark:hover:bg-zinc-800"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(id)}
                        className="rounded-full border border-red-200 px-3 py-1 text-xs font-medium text-red-600 transition hover:bg-red-50 dark:border-red-700 dark:text-red-400 dark:hover:bg-red-950/40"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
