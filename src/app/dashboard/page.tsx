import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/app/actions/auth";
import { Workout } from "@/types/workout";
import { WorkoutStatusButton } from "@/components/workouts/workout-status-button";

function getPriorityBadgeClass(priority: string) {
  switch (priority?.toLowerCase()) {
    case "high":
      return "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-900/60";
    case "medium":
      return "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-900/60";
    case "low":
      return "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-900/60";
    default:
      return "bg-zinc-100 text-zinc-700 border-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700";
  }
}

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const today = new Date().toISOString().split("T")[0];

  const { data: workouts, error } = await supabase
    .from("workouts")
    .select("*")
    .eq("workout_date", today)
    .order("created_at", { ascending: true });

  const todayWorkouts = (workouts as Workout[] | null) || [];
  const completedToday = todayWorkouts.filter((w) => w.completed).length;
  const pendingToday = todayWorkouts.length - completedToday;

  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-zinc-950 px-4 py-8 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header card */}
        <div className="rounded-2xl bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-sm border border-zinc-200 dark:border-zinc-800">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                Dashboard
              </h1>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                Logged in as{" "}
                <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                  {user.email}
                </span>
              </p>
            </div>

            <div className="flex items-center gap-3">
              <form action={signOut}>
                <button
                  type="submit"
                  className="rounded-lg border border-zinc-300 dark:border-zinc-700 px-3.5 py-2 text-xs font-medium text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                >
                  Sign out
                </button>
              </form>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="flex flex-wrap gap-3 mt-6 pt-6 border-t border-zinc-100 dark:border-zinc-800">
            <Link
              href="/workouts"
              className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 transition-colors shadow-sm"
            >
              Workouts
            </Link>
            <Link
              href="/history"
              className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800 transition-colors"
            >
              History
            </Link>
            <Link
              href="/workouts/new"
              className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800 transition-colors"
            >
              + New Workout
            </Link>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 shadow-xs">
            <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">
              Total Workouts Today
            </p>
            <p className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 mt-1">
              {todayWorkouts.length}
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 shadow-xs">
            <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">
              Completed Today
            </p>
            <p className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
              {completedToday}
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 shadow-xs">
            <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">
              Pending Today
            </p>
            <p className="text-3xl font-bold text-amber-600 dark:text-amber-400 mt-1">
              {pendingToday}
            </p>
          </div>
        </div>

        {/* Error Notice */}
        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
            <p className="font-semibold">Unable to load today&apos;s workouts</p>
            <p className="mt-1 text-xs opacity-90">{error.message}</p>
          </div>
        )}

        {/* Today's Workout List */}
        <div className="rounded-2xl bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-sm border border-zinc-200 dark:border-zinc-800 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-zinc-800">
            <div>
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                Today&apos;s Schedule
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                {new Intl.DateTimeFormat("en-US", {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                }).format(new Date())}
              </p>
            </div>
            <Link
              href="/workouts/new"
              className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 hover:underline"
            >
              + Add for Today
            </Link>
          </div>

          {!error && todayWorkouts.length === 0 ? (
            <div className="text-center py-10 px-4">
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                No workouts scheduled for today.
              </p>
              <div className="mt-4">
                <Link
                  href="/workouts/new"
                  className="inline-flex items-center justify-center rounded-lg bg-zinc-900 dark:bg-zinc-100 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors shadow-sm"
                >
                  Schedule a workout
                </Link>
              </div>
            </div>
          ) : (
            <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {todayWorkouts.map((workout) => (
                <div
                  key={workout.id}
                  className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-medium text-sm ${
                          workout.completed
                            ? "line-through text-zinc-400 dark:text-zinc-500"
                            : "text-zinc-900 dark:text-zinc-100"
                        }`}
                      >
                        {workout.title}
                      </span>
                      <span
                        className={`inline-flex items-center rounded px-1.5 py-0.5 text-[10px] font-medium border capitalize ${getPriorityBadgeClass(
                          workout.priority
                        )}`}
                      >
                        {workout.priority || "medium"}
                      </span>
                    </div>
                    {workout.description && (
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-1">
                        {workout.description}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-center shrink-0">
                    <WorkoutStatusButton
                      workoutId={workout.id}
                      completed={workout.completed}
                    />
                    <Link
                      href={`/workouts/${workout.id}/edit`}
                      className="text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors"
                    >
                      Edit
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
