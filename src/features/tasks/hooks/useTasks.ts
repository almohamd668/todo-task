import { useCallback, useEffect, useMemo, useState } from "react";
import type { NewTaskInput, Task, TaskFilter } from "../types";
import {
  STORAGE_KEY,
  createTask,
  deleteTask,
  filterTasks,
  parseStoredTasks,
  sanitizeTaskInput,
  taskStats,
  toggleTask,
} from "../utils/taskState";

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [activeFilter, setActiveFilterState] = useState<TaskFilter>("all");
  const [deleteCandidateId, setDeleteCandidateId] = useState<string | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const next = parseStoredTasks(window.localStorage.getItem(STORAGE_KEY));
    if (next.length === 0) {
      const now = Date.now();
      setTasks([
        {
          id: "seed-1",
          title: "Refactor Neon Styles",
          description: "Unify glassmorphism tokens across the dashboard.",
          completed: false,
          createdAt: now,
        },
        {
          id: "seed-2",
          title: "Review Task Flows",
          description: "Validate add, toggle, delete flows on mobile.",
          completed: true,
          createdAt: now - 1000 * 60 * 60 * 4,
        },
      ]);
      setIsHydrated(true);
      return;
    }
    setTasks(next);
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated || typeof window === "undefined") return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [isHydrated, tasks]);

  const setFilter = useCallback((filter: TaskFilter) => {
    setActiveFilterState(filter);
  }, []);

  const addTask = useCallback((input: NewTaskInput) => {
    const normalized = sanitizeTaskInput(input);
    if (!normalized) return false;

    setTasks((prev) => [createTask(normalized), ...prev]);
    return true;
  }, []);

  const toggleTaskStatus = useCallback((id: string) => {
    setTasks((prev) => toggleTask(prev, id));
  }, []);

  const requestDelete = useCallback((id: string) => {
    setDeleteCandidateId(id);
  }, []);

  const confirmDelete = useCallback(() => {
    if (!deleteCandidateId) return;
    setTasks((prev) => deleteTask(prev, deleteCandidateId));
    setDeleteCandidateId(null);
  }, [deleteCandidateId]);

  const cancelDelete = useCallback(() => {
    setDeleteCandidateId(null);
  }, []);

  const filteredTasks = useMemo(
    () => filterTasks(tasks, activeFilter),
    [tasks, activeFilter]
  );

  const stats = useMemo(() => taskStats(tasks), [tasks]);

  const deleteCandidate = useMemo(
    () => tasks.find((task) => task.id === deleteCandidateId) ?? null,
    [tasks, deleteCandidateId]
  );

  return {
    tasks,
    filteredTasks,
    activeFilter,
    setFilter,
    addTask,
    toggleTask: toggleTaskStatus,
    requestDelete,
    confirmDelete,
    cancelDelete,
    deleteCandidate,
    stats,
  };
}
