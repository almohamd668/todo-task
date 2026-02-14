import type { Task } from "../types";
import { TaskCard } from "./TaskCard";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { TaskFilter } from "../types";

type TaskListProps = {
  tasks: Task[];
  activeFilter: TaskFilter;
  onToggle: (id: string) => void;
  onRequestDelete: (id: string) => void;
  onCreate: () => void;
};

export function TaskList({
  tasks,
  activeFilter,
  onToggle,
  onRequestDelete,
  onCreate,
}: TaskListProps) {
  const reduceMotion = useReducedMotion();

  if (tasks.length === 0) {
    return (
      <div className="p-6 border-2 border-dashed rounded-xl text-center bg-[var(--bg-soft)] border-[rgba(169,91,242,0.5)]">
        <p className="text-[1.05rem] mb-1">No tasks in this filter yet</p>
        <p className="text-sm text-[var(--text-muted)] mb-3">Create a new task to start tracking your workflow.</p>
        <button
          type="button"
          className="group relative inline-flex items-center px-3 py-2 rounded-lg font-semibold cursor-pointer transition-transform duration-150 hover:-translate-y-1 active:translate-y-0 text-white bg-gradient-to-r from-[var(--primary)] to-[var(--primary-strong)] shadow-[0_0_20px_rgba(140,43,238,0.45)]"
          onClick={onCreate}
        >
          <span className="absolute inset-y-[-2px] left-[-30%] w-[28%] transform -skew-x-24 bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.35)] to-transparent transition-transform duration-700 group-hover:translate-x-[420%]" aria-hidden />
          Add New Task
        </button>
      </div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={activeFilter}
        className="task-grid"
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
        transition={{ duration: reduceMotion ? 0 : 0.2 }}
      >
        <AnimatePresence mode="popLayout">
          {tasks.map((task, index) => (
            <TaskCard
              key={task.id}
              index={index}
              task={task}
              onToggle={onToggle}
              onRequestDelete={onRequestDelete}
            />
          ))}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
}
