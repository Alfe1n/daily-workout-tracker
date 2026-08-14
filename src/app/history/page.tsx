import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Workout } from "@/types/workout";
import { WorkoutStatusButton } from "@/components/workouts/workout-status-button";

function formatDateHeader(dateString: string) {
  try {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-US", {
      weekday: "long",
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(date);
  } catch {
    return dateString;
  }
}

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

export default async function HistoryPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: workouts, error } = await supabase
    .from("workouts")
    .select("*")
    .order("workout_date", { ascending: false });

  const workoutList = (workouts as Workout[] | null) || [];
  const completedCount = workoutList.filter((w) => w.completed).length;
  const pendingCount = workoutList.length - completedCount;
  const completionRate =
    workoutList.length > 0
      ? Math.round((completedCount / workoutList.length) * 100)
      : 0;

  // Group workouts by date
  const groupedWorkouts = workoutList.reduce<Record<string, Workout[]>>(
    (acc, workout) => {
      const dateKey = workout.workout_date || "Undated";
      if (!acc[dateKey]) {
        acc[dateKey] = [];
      }
      acc[dateKey].push(workout);
      return acc;
    },
    {}
  );

  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-zinc-950 px-4 py-8 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-zinc-200 dark:border-zinc-800">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Workout History
            </h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
              Review your past logs, completion status, and training history.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center rounded-lg border border-zinc-300 dark:border-zinc-700 px-4 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              Dashboard
            </Link>
            <Link
              href="/workouts"
              className="inline-flex items-center justify-center rounded-lg bg-zinc-900 dark:bg-zinc-100 px-4 py-2 text-sm font-medium text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors shadow-sm"
            >
              Workouts
            </Link>
          </div>
        </div>

        {/* Stats Summary */}
        {workoutList.length > 0 && (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 shadow-xs">
              <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">Total Logged</p>
              <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mt-1">
                {workoutList.length}
              </p>
            </div>
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 shadow-xs">
              <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">Completed</p>
              <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                {completedCount}{" "}
                <span className="text-xs font-normal text-zinc-500 dark:text-zinc-400">
                  ({completionRate}%)
                </span>
              </p>
            </div>
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 shadow-xs">
              <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">Pending / Missed</p>
              <p className="text-2xl font-bold text-amber-600 dark:text-amber-400 mt-1">
                {pendingCount}
              </p>
            </div>
          </div>
        )}

        {/* Error Notice */}
        {error && (
          <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
            <p className="font-semibold">Unable to load history</p>
            <p className="mt-1 text-xs opacity-90">{error.message}</p>
          </div>
        )}

        {/* Empty State */}
        {!error && workoutList.length === 0 ? (
          <div className="mt-12 text-center py-16 px-4 rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-800 bg-white dark:bg-zinc-900/50">
            <div className="mx-auto w-12 h-12 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-500 dark:text-zinc-400 mb-4 text-xl">
              📅
            </div>
            <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
              No workout history yet
            </h3>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto">
              Your logged workout routines will appear here organized chronologically by date.
            </p>
            <div className="mt-6">
              <Link
                href="/workouts"
                className="inline-flex items-center justify-center rounded-lg bg-zinc-900 dark:bg-zinc-100 px-4 py-2.5 text-sm font-medium text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors shadow-sm"
              >
                Go to Workouts
              </Link>
            </div>
          </div>
        ) : (
          /* Grouped Date Timeline */
          <div className="mt-8 space-y-8">
            {Object.entries(groupedWorkouts).map(([dateKey, items]) => (
              <section key={dateKey} className="space-y-3">
                <div className="flex items-center gap-3">
                  <h2 className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">
                    {formatDateHeader(dateKey)}
                  </h2>
                  <div className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
                  <span className="text-xs text-zinc-400 dark:text-zinc-500 font-medium">
                    {items.length} {items.length === 1 ? "entry" : "entries"}
                  </span>
                </div>

                <div className="space-y-3">
                  {items.map((workout) => (
                    <div
                      key={workout.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 shadow-xs hover:border-zinc-300 dark:hover:border-zinc-700 transition"
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`mt-0.5 w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 ${
                            workout.completed
                              ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                              : "bg-zinc-100 text-zinc-400 dark:bg-zinc-800 dark:text-zinc-500"
                          }`}
                        >
                          {workout.completed ? "✓" : "○"}
                        </div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3
                              className={`font-semibold text-sm ${
                                workout.completed
                                  ? "text-zinc-500 dark:text-zinc-400 line-through"
                                  : "text-zinc-900 dark:text-zinc-100"
                              }`}
                            >
                              {workout.title}
                            </h3>
                            <span
                              className={`inline-flex items-center rounded px-1.5 py-0.5 text-[11px] font-medium border capitalize ${getPriorityBadgeClass(
                                workout.priority
                              )}`}
                            >
                              {workout.priority || "medium"}
                            </span>
                          </div>
                          {workout.description && (
                            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-2">
                              {workout.description}
                            </p>
                          )}
                        </div>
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
              </section>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
