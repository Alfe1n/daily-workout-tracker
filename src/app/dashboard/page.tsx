import Link from "next/link";

export default function DashboardPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 text-center">
      <h1 className="text-3xl font-bold tracking-tight mb-4">Dashboard</h1>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        Overview of your workout statistics and recent activities.
      </p>
      <div className="flex flex-wrap gap-4 justify-center">
        <Link
          href="/workouts"
          className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800 transition-colors"
        >
          Workouts
        </Link>
        <Link
          href="/history"
          className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800 transition-colors"
        >
          History
        </Link>
      </div>
    </main>
  );
}
