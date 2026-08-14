import Link from "next/link";

export default function HistoryPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 text-center">
      <h1 className="text-3xl font-bold tracking-tight mb-4">Workout History</h1>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        Review your past workout logs and milestones.
      </p>
      <Link
        href="/dashboard"
        className="text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 underline underline-offset-4"
      >
        Back to Dashboard
      </Link>
    </main>
  );
}
