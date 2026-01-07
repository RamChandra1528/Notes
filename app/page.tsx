import { NotesUI } from "./components/NotesUI";

export default function Home() {
  return (
    <div className="flex min-h-screen justify-center bg-zinc-50 px-4 py-10 font-sans dark:bg-black">
      <main className="w-full max-w-4xl space-y-8">
        <header className="space-y-2 border-b border-zinc-200 pb-4 dark:border-zinc-800">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Notes
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Create, view, edit, and delete notes. Data is stored in MongoDB.
          </p>
        </header>
        <NotesUI />
      </main>
    </div>
  );
}
