import { useMemo } from "react";
import type { Task } from "../types";
import { motion, useReducedMotion } from "framer-motion";

type TaskCardProps = {
  task: Task;
  index: number;
  onToggle: (id: string) => void;
  onRequestDelete: (id: string) => void;
};

const iconButtonDangerClass =
  "rounded-lg border border-[rgba(239,68,68,0.35)] bg-transparent px-[9px] py-[6px] text-[#ffb4b4] transition duration-200 ease-out hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(239,68,68,0.4)]";

const primarySoftButtonClass =
  "rounded-[10px] border border-[rgba(169,91,242,0.42)] bg-[rgba(140,43,238,0.22)] px-[13px] py-[9px] font-semibold text-[#efe9ff] transition duration-200 ease-out hover:-translate-y-px active:translate-y-0";

const outlineButtonClass =
  "rounded-[10px] border border-border-soft bg-transparent px-[13px] py-[9px] font-semibold text-text-main transition duration-200 ease-out hover:-translate-y-px active:translate-y-0";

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
      className={[
        "group relative overflow-hidden rounded-[14px] border border-border-soft border-l-[3px] bg-[rgba(25,16,34,0.7)] p-[11px] shadow-[0_8px_24px_rgba(0,0,0,0.24)] max-[420px]:p-2.5",
        task.completed ? "border-l-primary opacity-[0.82]" : "border-l-cyan",
      ].join(" ")}
    >
      <div
        className={[
          "pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200",
          task.completed
            ? "bg-[linear-gradient(90deg,rgba(140,43,238,0.09),transparent_40%)] group-hover:opacity-100"
            : "bg-[linear-gradient(90deg,rgba(0,217,255,0.08),transparent_40%)] group-hover:opacity-100",
        ].join(" ")}
      />

      <div className="relative mb-2 flex justify-between gap-2">
        <span
          className={[
            "rounded-full border px-2.5 py-1.5 text-[0.76rem] font-semibold",
            task.completed
              ? "border-[rgba(169,91,242,0.5)] bg-[rgba(140,43,238,0.1)] text-[#cfb4ff] shadow-[0_0_10px_rgba(140,43,238,0.18)]"
              : "border-[rgba(0,217,255,0.5)] bg-[rgba(0,217,255,0.08)] text-cyan shadow-[0_0_10px_rgba(0,217,255,0.2)]",
          ].join(" ")}
        >
          {task.completed ? "Done" : "Active"}
        </span>
        <button
          type="button"
          className={iconButtonDangerClass}
          onClick={() => onRequestDelete(task.id)}
          aria-label={`Delete ${task.title}`}
        >
          Delete
        </button>
      </div>

      <h3
        className={[
          "relative m-0 text-base",
          task.completed ? "text-[#aea0cb] line-through" : "text-text-main",
        ].join(" ")}
      >
        {task.title}
      </h3>

      {task.description ? (
        <p
          className={[
            "relative mb-2.5 mt-[7px] text-[0.9rem] leading-[1.4]",
            task.completed ? "text-[#9e92b7]" : "text-[#c8bbde]",
          ].join(" ")}
        >
          {task.description}
        </p>
      ) : (
        <p className="relative mb-2.5 mt-[7px] text-[0.9rem] italic text-[#857a9d]">No description</p>
      )}

      <div className="relative flex items-center justify-between gap-2 border-t border-border-soft pt-[9px] max-[420px]:flex-col max-[420px]:items-start">
        <span className="text-[0.78rem] text-text-muted">{createdLabel}</span>
        <button
          type="button"
          className={task.completed ? outlineButtonClass : primarySoftButtonClass}
          onClick={() => onToggle(task.id)}
        >
          {task.completed ? "Mark Active" : "Mark Done"}
        </button>
      </div>
    </motion.article>
  );
}
