import { useMemo } from "react";
import type { Task } from "../types";
import { motion, useReducedMotion } from "framer-motion";

type TaskCardProps = {
  task: Task;
  index: number;
  onToggle: (id: string) => void;
  onRequestDelete: (id: string) => void;
};

export function TaskCard({ task, index, onToggle, onRequestDelete }: TaskCardProps) {
  const reduceMotion = useReducedMotion();

  const createdLabel = useMemo(
    () =>
      new Date(task.createdAt).toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
    [task.createdAt]
  );

  return (
    <motion.article
      layout
      initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
      animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -14, scale: 0.97 }}
      transition={{
        duration: reduceMotion ? 0 : 0.24,
        delay: reduceMotion ? 0 : Math.min(index * 0.025, 0.16),
      }}
      whileHover={reduceMotion ? undefined : { y: -4, scale: 1.01 }}
      className={
        task.completed
          ? "group relative overflow-hidden border border-[var(--border-soft)] rounded-xl p-3 shadow-[0_8px_24px_rgba(0,0,0,0.24)] border-l-4 border-l-[var(--primary)] opacity-90"
          : "group relative overflow-hidden border border-[var(--border-soft)] rounded-xl p-3 shadow-[0_8px_24px_rgba(0,0,0,0.24)] border-l-4 border-l-[var(--cyan)]"
      }
    >
      <div className={task.completed ? "absolute inset-0 opacity-0 pointer-events-none transition-opacity duration-200 group-hover:opacity-100 bg-[linear-gradient(90deg,_rgba(140,43,238,0.09),_transparent_40%)]" : "absolute inset-0 opacity-0 pointer-events-none transition-opacity duration-200 group-hover:opacity-100 bg-[linear-gradient(90deg,_rgba(0,217,255,0.08),_transparent_40%)]"} />

      <div className="flex justify-between gap-2 mb-2">
        <span className={task.completed ? "inline-flex items-center rounded-full px-3 py-1 text-[0.76rem] font-semibold text-[#cfb4ff] border-[rgba(169,91,242,0.5)] bg-[rgba(140,43,238,0.1)] shadow-[0_0_10px_rgba(140,43,238,0.18)]" : "inline-flex items-center rounded-full px-3 py-1 text-[0.76rem] font-semibold text-[var(--cyan)] border-[rgba(0,217,255,0.5)] bg-[rgba(0,217,255,0.08)] shadow-[0_0_10px_rgba(0,217,255,0.2)]"}>
          {task.completed ? "Done" : "Active"}
        </span>
        <button
          type="button"
          className="border border-[rgba(239,68,68,0.35)] text-[#ffb4b4] rounded-md px-2 py-1 bg-transparent cursor-pointer"
          onClick={() => onRequestDelete(task.id)}
          aria-label={`Delete ${task.title}`}
        >
          Delete
        </button>
      </div>

      <h3 className={task.completed ? "m-0 text-base font-semibold line-through text-[#aea0cb]" : "m-0 text-base font-semibold"}>{task.title}</h3>

      {task.description ? (
        <p className={task.completed ? "my-2 text-[0.9rem] leading-6 text-[#9e92b7]" : "my-2 text-[0.9rem] leading-6 text-[color:#c8bbde]"}>
          {task.description}
        </p>
      ) : (
        <p className="my-2 text-[0.9rem] leading-6 text-[#857a9d] italic">No description</p>
      )}

      <div className="flex items-center justify-between gap-2 border-t border-[var(--border-soft)] pt-2">
        <span className="text-[var(--text-muted)] text-sm">{createdLabel}</span>
        <button
          type="button"
          className={
            task.completed
              ? "inline-flex items-center px-3 py-2 rounded-lg font-semibold text-[var(--text-main)] bg-transparent border border-[var(--border-soft)]"
              : "inline-flex items-center px-3 py-2 rounded-lg font-semibold text-[var(--text-main)] bg-[rgba(140,43,238,0.22)] border border-[rgba(169,91,242,0.42)]"
          }
          onClick={() => onToggle(task.id)}
        >
          {task.completed ? "Mark Active" : "Mark Done"}
        </button>
      </div>
    </motion.article>
  );
}
