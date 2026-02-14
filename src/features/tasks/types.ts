export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: number;
}

export type TaskFilter = "all" | "completed" | "uncompleted";

export interface NewTaskInput {
  title: string;
  description?: string;
}

export interface TaskStats {
  total: number;
  completed: number;
  uncompleted: number;
}
