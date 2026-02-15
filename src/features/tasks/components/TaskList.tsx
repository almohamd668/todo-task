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

const primaryButtonClass =
  "relative inline-flex overflow-hidden rounded-[10px] border-0 bg-[linear-gradient(90deg,var(--color-primary),var(--color-primary-strong))] px-[13px] py-[9px] font-semibold text-white shadow-[0_0_20px_rgba(140,43,238,0.45)] transition duration-200 ease-out hover:-translate-y-px active:translate-y-0 after:pointer-events-none after:absolute after:-bottom-0.5 after:-left-[30%] after:-top-0.5 after:w-[28%] after:skew-x-[-24deg] after:bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.35),transparent)] after:content-[''] after:transition-transform after:duration-700 hover:after:translate-x-[420%]";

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
      <div className="rounded-2xl border border-dashed border-[rgba(169,91,242,0.5)] bg-white/[0.02] p-6 text-center">
        <p className="mb-1.5 mt-0 text-[1.05rem]">No tasks in this filter yet</p>
        <p className="mb-3.5 mt-0 text-text-muted">Create a new task to start tracking your workflow.</p>
        <button type="button" className={primaryButtonClass} onClick={onCreate}>
          Add New Task
        </button>
      </div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={activeFilter}
        className="mt-2.5 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3"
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
