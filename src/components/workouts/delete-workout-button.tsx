"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

interface DeleteWorkoutButtonProps {
  workoutId: string;
  workoutTitle: string;
}

export function DeleteWorkoutButton({
  workoutId,
  workoutTitle,
}: DeleteWorkoutButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDelete = async () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${workoutTitle}"? This action cannot be undone.`
    );
    if (!confirmed) return;

    setLoading(true);
    setError(null);

    try {
      const supabase = createClient();
      const { error: deleteError } = await supabase
        .from("workouts")
        .delete()
        .eq("id", workoutId);

      if (deleteError) {
        setError(deleteError.message);
        setLoading(false);
        return;
      }

      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to delete workout."
      );
      setLoading(false);
    }
  };

  return (
    <div className="inline-flex flex-col items-start">
      <button
        type="button"
        onClick={handleDelete}
        disabled={loading}
        className="inline-flex items-center text-xs font-medium text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer transition-colors"
      >
        {loading ? "Deleting..." : "Delete"}
      </button>
      {error && (
        <span className="text-[11px] text-red-600 dark:text-red-400 mt-1">
          {error}
        </span>
      )}
    </div>
  );
}
