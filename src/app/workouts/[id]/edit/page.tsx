import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { WorkoutForm } from "@/components/workouts/workout-form";
import { Workout } from "@/types/workout";

interface EditWorkoutPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditWorkoutPage({
  params,
}: EditWorkoutPageProps) {
  const { id } = await params;

  if (!id) {
    notFound();
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: workout, error } = await supabase
    .from("workouts")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !workout) {
    notFound();
  }

  const typedWorkout = workout as Workout;

  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-zinc-950 px-4 py-8 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Navigation Breadcrumb */}
        <div className="mb-6">
          <Link
            href="/workouts"
            className="text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            ← Back to Workouts
          </Link>
        </div>

        {/* Card */}
        <div className="rounded-2xl bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-sm border border-zinc-200 dark:border-zinc-800">
          <div className="mb-6">
            <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Edit Workout
            </h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
              Update the details of your workout routine.
            </p>
          </div>

          <WorkoutForm
            isEdit={true}
            initialData={{
              id: typedWorkout.id,
              title: typedWorkout.title,
              description: typedWorkout.description,
              workout_date: typedWorkout.workout_date,
              priority: typedWorkout.priority,
            }}
          />
        </div>
      </div>
    </main>
  );
}
