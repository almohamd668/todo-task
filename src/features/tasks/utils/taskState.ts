import type { NewTaskInput, Task, TaskFilter, TaskStats } from "../types.js";

export const STORAGE_KEY = "todo-neon.tasks.v1";

export interface SanitizedTaskInput {
  title: string;
  description?: string;
}

export function sanitizeTaskInput(input: NewTaskInput): SanitizedTaskInput | null {
  const title = input.title.trim();
  if (!title) return null;

  const description = input.description?.trim();
  return {
    title,
    description: description ? description : undefined,
  };
}

export function createTask(
  input: SanitizedTaskInput,
  now: number = Date.now(),
  idFactory: () => string = () => crypto.randomUUID()
): Task {
  return {
    id: idFactory(),
    title: input.title,
    description: input.description,
    completed: false,
    createdAt: now,
  };
}

export function toggleTask(tasks: Task[], id: string): Task[] {
  return tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
}

export function deleteTask(tasks: Task[], id: string): Task[] {
  return tasks.filter((task) => task.id !== id);
}

export function filterTasks(tasks: Task[], filter: TaskFilter): Task[] {
  if (filter === "completed") return tasks.filter((task) => task.completed);
  if (filter === "uncompleted") return tasks.filter((task) => !task.completed);
  return tasks;
}

export function taskStats(tasks: Task[]): TaskStats {
  const completed = tasks.filter((task) => task.completed).length;
  return {
    total: tasks.length,
    completed,
    uncompleted: tasks.length - completed,
  };
}

export function parseStoredTasks(raw: string | null): Task[] {
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];

    const tasks = parsed.filter(isTask).map((task) => ({
      ...task,
      title: task.title.trim(),
      description: task.description?.trim() || undefined,
    }));

    return tasks
      .filter((task) => task.title.length > 0)
      .sort((a, b) => b.createdAt - a.createdAt);
  } catch {
    return [];
  }
}

function isTask(value: unknown): value is Task {
  if (!value || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;

  return (
    typeof record.id === "string" &&
    typeof record.title === "string" &&
    (typeof record.description === "string" || typeof record.description === "undefined") &&
    typeof record.completed === "boolean" &&
    typeof record.createdAt === "number"
  );
}
