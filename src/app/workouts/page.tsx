import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Workout } from "@/types/workout";
import { WorkoutStatusButton } from "@/components/workouts/workout-status-button";
import { DeleteWorkoutButton } from "@/components/workouts/delete-workout-button";

function formatDate(dateString: string) {
  try {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-US", {
      weekday: "short",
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

export default async function WorkoutsPage() {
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
    .order("workout_date", { ascending: true });

  const workoutList = (workouts as Workout[] | null) || [];

  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-zinc-950 px-4 py-8 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-zinc-200 dark:border-zinc-800">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                Workouts
              </h1>
              <span className="inline-flex items-center rounded-full bg-zinc-100 dark:bg-zinc-800 px-2.5 py-0.5 text-xs font-medium text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700">
                {workoutList.length} {workoutList.length === 1 ? "routine" : "routines"}
              </span>
            </div>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
              Manage and track your scheduled workout sessions.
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
              href="/workouts/new"
              className="inline-flex items-center justify-center rounded-lg bg-zinc-900 dark:bg-zinc-100 px-4 py-2 text-sm font-medium text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors shadow-sm"
            >
              + New Workout
            </Link>
          </div>
        </div>

        {/* Supabase Error Notice */}
        {error && (
          <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
            <p className="font-semibold">Unable to load workouts</p>
            <p className="mt-1 text-xs opacity-90">{error.message}</p>
          </div>
        )}

        {/* Content */}
        {!error && workoutList.length === 0 ? (
          <div className="mt-12 text-center py-16 px-4 rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-800 bg-white dark:bg-zinc-900/50">
            <div className="mx-auto w-12 h-12 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-500 dark:text-zinc-400 mb-4 text-xl">
              🏋️
            </div>
            <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
              No workouts found
            </h3>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto">
              You haven&apos;t added any workouts yet. Create a new workout routine to start tracking your progress.
            </p>
            <div className="mt-6">
              <Link
                href="/workouts/new"
                className="inline-flex items-center justify-center rounded-lg bg-zinc-900 dark:bg-zinc-100 px-4 py-2.5 text-sm font-medium text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors shadow-sm"
              >
                Create your first workout
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {workoutList.map((workout) => (
              <div
                key={workout.id}
                className="flex flex-col justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 shadow-xs transition hover:border-zinc-300 dark:hover:border-zinc-700"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h2
                      className={`font-semibold text-base leading-snug ${
                        workout.completed
                          ? "line-through text-zinc-500 dark:text-zinc-400"
                          : "text-zinc-900 dark:text-zinc-100"
                      }`}
                    >
                      {workout.title}
                    </h2>
                    <span
                      className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium border capitalize shrink-0 ${getPriorityBadgeClass(
                        workout.priority
                      )}`}
                    >
                      {workout.priority || "medium"}
                    </span>
                  </div>

                  {workout.description && (
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-3 mb-4">
                      {workout.description}
                    </p>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800 space-y-3">
                  <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                    <span>
                      {workout.workout_date
                        ? formatDate(workout.workout_date)
                        : "No date set"}
                    </span>
                    <span className="capitalize">
                      Status:{" "}
                      <strong className="text-zinc-700 dark:text-zinc-300">
                        {workout.completed ? "Completed" : "Pending"}
                      </strong>
                    </span>
                  </div>

                  {/* Actions Row */}
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <WorkoutStatusButton
                      workoutId={workout.id}
                      completed={workout.completed}
                    />

                    <div className="flex items-center gap-3">
                      <Link
                        href={`/workouts/${workout.id}/edit`}
                        className="text-xs font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors"
                      >
                        Edit
                      </Link>
                      <span className="text-zinc-300 dark:text-zinc-700">|</span>
                      <DeleteWorkoutButton
                        workoutId={workout.id}
                        workoutTitle={workout.title}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
