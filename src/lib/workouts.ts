import { SupabaseClient } from "@supabase/supabase-js";
import { Workout, WorkoutPriority } from "@/types/workout";

export interface CreateWorkoutInput {
  title: string;
  description?: string | null;
  workout_date: string;
  priority: WorkoutPriority;
}

export interface UpdateWorkoutInput {
  title?: string;
  description?: string | null;
  workout_date?: string;
  priority?: WorkoutPriority;
  completed?: boolean;
}

/**
 * Fetch all workouts for the authenticated user, ordered by date ascending.
 */
export async function getWorkouts(supabase: SupabaseClient): Promise<{
  data: Workout[] | null;
  error: Error | null;
}> {
  const { data, error } = await supabase
    .from("workouts")
    .select("*")
    .order("workout_date", { ascending: true });

  return { data: data as Workout[] | null, error };
}

/**
 * Fetch workout by ID for the authenticated user.
 */
export async function getWorkoutById(
  supabase: SupabaseClient,
  id: string
): Promise<{
  data: Workout | null;
  error: Error | null;
}> {
  const { data, error } = await supabase
    .from("workouts")
    .select("*")
    .eq("id", id)
    .single();

  return { data: data as Workout | null, error };
}

/**
 * Create a new workout. Requires an authenticated user session.
 */
export async function createWorkout(
  supabase: SupabaseClient,
  userId: string,
  input: CreateWorkoutInput
): Promise<{
  data: Workout | null;
  error: Error | null;
}> {
  const { data, error } = await supabase
    .from("workouts")
    .insert({
      user_id: userId,
      title: input.title.trim(),
      description: input.description?.trim() || null,
      workout_date: input.workout_date,
      priority: input.priority,
      completed: false,
    })
    .select()
    .single();

  return { data: data as Workout | null, error };
}

/**
 * Update a workout by ID.
 */
export async function updateWorkout(
  supabase: SupabaseClient,
  id: string,
  input: UpdateWorkoutInput
): Promise<{
  data: Workout | null;
  error: Error | null;
}> {
  const { data, error } = await supabase
    .from("workouts")
    .update({
      ...input,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select()
    .single();

  return { data: data as Workout | null, error };
}

/**
 * Delete a workout by ID.
 */
export async function deleteWorkout(
  supabase: SupabaseClient,
  id: string
): Promise<{
  error: Error | null;
}> {
  const { error } = await supabase.from("workouts").delete().eq("id", id);
  return { error };
}

/**
 * Toggle workout completion status.
 */
export async function toggleWorkoutCompletion(
  supabase: SupabaseClient,
  id: string,
  completed: boolean
): Promise<{
  error: Error | null;
}> {
  const { error } = await supabase
    .from("workouts")
    .update({
      completed,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  return { error };
}
