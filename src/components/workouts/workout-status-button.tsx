"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

interface WorkoutStatusButtonProps {
  workoutId: string;
  completed: boolean;
}

export function WorkoutStatusButton({
  workoutId,
  completed,
}: WorkoutStatusButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleToggle = async () => {
    setLoading(true);
    setError(null);

    try {
      const supabase = createClient();
      const nextCompleted = !completed;
      const { error: updateError } = await supabase
        .from("workouts")
        .update({
          completed: nextCompleted,
          updated_at: new Date().toISOString(),
        })
        .eq("id", workoutId);

      if (updateError) {
        setError(updateError.message);
        setLoading(false);
        return;
      }

      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to update workout status."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="inline-flex flex-col items-start">
      <button
        type="button"
        onClick={handleToggle}
        disabled={loading}
        title={completed ? "Click to mark pending" : "Click to mark complete"}
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
          completed
            ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-900/60 dark:hover:bg-emerald-900/50"
            : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 border border-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700 dark:hover:bg-zinc-700"
        }`}
      >
        <span
          className={`w-1.5 h-1.5 rounded-full ${
            completed ? "bg-emerald-500" : "bg-zinc-400"
          }`}
        />
        {loading
          ? "Updating..."
          : completed
          ? "Mark Pending"
          : "Mark Complete"}
      </button>
      {error && (
        <span className="text-[11px] text-red-600 dark:text-red-400 mt-1">
          {error}
        </span>
      )}
    </div>
  );
}
