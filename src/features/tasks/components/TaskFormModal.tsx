import { useCallback, useEffect, useState, type FormEvent } from "react";
import type { NewTaskInput } from "../types";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

type TaskFormModalProps = {
  open: boolean;
  onClose: () => void;
  onSubmit: (input: NewTaskInput) => boolean;
};

const secondaryButtonClass =
  "rounded-[10px] border border-border-soft bg-white/[0.04] px-[13px] py-[9px] font-semibold text-[#cfc3e7] transition duration-200 ease-out hover:-translate-y-px active:translate-y-0 max-[420px]:w-full";

const primaryButtonClass =
  "relative overflow-hidden rounded-[10px] border-0 bg-[linear-gradient(90deg,var(--color-primary),var(--color-primary-strong))] px-[13px] py-[9px] font-semibold text-white shadow-[0_0_20px_rgba(140,43,238,0.45)] transition duration-200 ease-out hover:-translate-y-px active:translate-y-0 max-[420px]:w-full after:pointer-events-none after:absolute after:-bottom-0.5 after:-left-[30%] after:-top-0.5 after:w-[28%] after:skew-x-[-24deg] after:bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.35),transparent)] after:content-[''] after:transition-transform after:duration-700 hover:after:translate-x-[420%]";

const iconButtonClass =
  "rounded-lg border border-border-soft bg-transparent px-[9px] py-[6px] text-[#c7b8e1] transition duration-200 ease-out hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50";

const fieldInputBaseClass =
  "w-full rounded-[10px] border border-border-soft bg-black/25 px-3 py-[11px] text-[0.95rem] text-text-main transition duration-200 ease-out placeholder:text-text-muted focus:border-[rgba(140,43,238,0.8)] focus:shadow-[0_0_14px_rgba(140,43,238,0.28)] focus:outline-none max-[420px]:text-[0.86rem]";

export function TaskFormModal({ open, onClose, onSubmit }: TaskFormModalProps) {
  const reduceMotion = useReducedMotion();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  const resetForm = useCallback(() => {
    setTitle("");
    setDescription("");
    setError("");
  }, []);

  useEffect(() => {
    if (open) resetForm();
  }, [open, resetForm]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const didCreate = onSubmit({ title, description });
    if (!didCreate) {
      setError("Task title is required.");
      return;
    }

    resetForm();
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-40 grid place-items-center bg-[rgba(10,6,16,0.82)] p-[14px] backdrop-blur-[4px]"
          role="dialog"
          aria-modal="true"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.2 }}
        >
          <motion.div
            className="max-h-[calc(100dvh-28px)] w-full max-w-[760px] overflow-y-auto rounded-[18px] border border-border-soft bg-bg-panel shadow-[0_14px_38px_rgba(0,0,0,0.45)]"
            onClick={(event) => event.stopPropagation()}
            initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.96 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: reduceMotion ? 0 : 0.24 }}
          >
            <div className="flex items-center justify-between border-b border-border-soft px-5 py-[18px] max-[420px]:px-[14px] max-[420px]:py-[14px]">
              <div>
                <p className="m-0 mb-1 text-[0.7rem] uppercase tracking-[0.07em] text-text-muted max-[420px]:text-[0.62rem]">
                  Add Task
                </p>
                <h3 className="m-0 text-[1.4rem] max-[420px]:text-[1.1rem]">Add New Task</h3>
              </div>
              <button
                type="button"
                className={iconButtonClass}
                onClick={onClose}
                aria-label="Close add task modal"
              >
                x
              </button>
            </div>

            <form className="flex flex-col gap-4 overflow-y-auto p-5" onSubmit={handleSubmit} noValidate>
              <div>
                <label
                  htmlFor="task-title"
                  className="mb-1.5 block font-medium max-[420px]:text-[0.86rem]"
                >
                  Title
                </label>
                <input
                  id="task-title"
                  type="text"
                  value={title}
                  onChange={(event) => {
                    setTitle(event.target.value);
                    if (error) setError("");
                  }}
                  placeholder="Enter task title..."
                  className={`${fieldInputBaseClass} ${error ? "border-[rgba(239,68,68,0.72)]" : ""}`}
                />
                {error && <p className="mt-1.5 text-[0.85rem] text-[#ff9f9f]">{error}</p>}
              </div>

              <div>
                <label
                  htmlFor="task-description"
                  className="mb-1.5 block font-medium max-[420px]:text-[0.86rem]"
                >
                  Description
                </label>
                <textarea
                  id="task-description"
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  placeholder="Enter task description..."
                  rows={5}
                  className={`${fieldInputBaseClass} min-h-[120px] resize-y`}
                />
              </div>

              <div className="mt-1 flex justify-end gap-2.5 max-[420px]:flex-col">
                <button type="button" className={secondaryButtonClass} onClick={onClose}>
                  Cancel
                </button>
                <button type="submit" className={primaryButtonClass}>
                  Create Task
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
