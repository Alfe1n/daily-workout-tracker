import Link from "next/link";

export default function WorkoutsPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 text-center">
      <h1 className="text-3xl font-bold tracking-tight mb-4">Workouts</h1>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        Manage and view your workout routines and sessions.
      </p>
      <div className="flex flex-wrap gap-4 justify-center">
        <Link
          href="/workouts/new"
          className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 transition-colors"
        >
          New Workout
        </Link>
        <Link
          href="/dashboard"
          className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800 transition-colors"
        >
          Dashboard
        </Link>
      </div>
    </main>
  );
}
