import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/app/actions/auth";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 sm:p-12 text-center bg-zinc-50 dark:bg-zinc-950">
      <div className="w-full max-w-lg space-y-6 rounded-2xl bg-white dark:bg-zinc-900 p-8 shadow-sm border border-zinc-200 dark:border-zinc-800">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Dashboard
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            {user ? (
              <>
                Logged in as <span className="font-semibold text-zinc-900 dark:text-zinc-100">{user.email}</span>
              </>
            ) : (
              "Overview of your workout statistics and recent activities."
            )}
          </p>
        </div>

        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            href="/workouts"
            className="rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 transition-colors"
          >
            Workouts
          </Link>
          <Link
            href="/history"
            className="rounded-lg border border-zinc-300 px-4 py-2.5 text-sm font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800 transition-colors"
          >
            History
          </Link>
        </div>

        {user && (
          <form action={signOut} className="pt-4 border-t border-zinc-200 dark:border-zinc-800">
            <button
              type="submit"
              className="text-sm font-medium text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 cursor-pointer"
            >
              Sign out
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
