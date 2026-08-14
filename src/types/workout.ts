export type WorkoutPriority = "low" | "medium" | "high";

export interface Workout {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  workout_date: string;
  priority: WorkoutPriority;
  completed: boolean;
  created_at: string;
  updated_at: string;
}
