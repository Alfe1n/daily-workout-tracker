import Link from "next/link";

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 text-center">
      <h1 className="text-3xl font-bold tracking-tight mb-4">Register</h1>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        Create a new Daily Workout Tracker account.
      </p>
      <Link
        href="/"
        className="text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 underline underline-offset-4"
      >
        Back to Home
      </Link>
    </main>
  );
}
