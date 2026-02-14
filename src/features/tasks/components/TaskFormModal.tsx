import { useCallback, useEffect, useState, type FormEvent } from "react";
import type { NewTaskInput } from "../types";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

type TaskFormModalProps = {
  open: boolean;
  onClose: () => void;
  onSubmit: (input: NewTaskInput) => boolean;
};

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
          className="fixed inset-0 z-40 grid place-items-center bg-[rgba(10,6,16,0.82)] backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.2 }}
        >
          <motion.div
            className="w-full max-w-[760px] border border-[var(--border-soft)] rounded-xl bg-[var(--bg-panel)] shadow-[0_14px_38px_rgba(0,0,0,0.45)] max-h-[calc(100dvh-28px)] overflow-y-auto"
            onClick={(event) => event.stopPropagation()}
            initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.96 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: reduceMotion ? 0 : 0.24 }}
          >
            <div className="px-5 py-4 border-b border-[var(--border-soft)] flex justify-between items-center">
              <div>
                <p className="m-0 mb-1 text-xs uppercase tracking-wider text-[var(--text-muted)]">Add Task</p>
                <h3 className="m-0 text-xl">Add New Task</h3>
              </div>
              <button
                type="button"
                className="border border-[var(--border-soft)] rounded-md px-2 py-1 bg-transparent text-[var(--text-muted)] cursor-pointer"
                onClick={onClose}
                aria-label="Close add task modal"
              >
                x
              </button>
            </div>

            <form className="p-5 flex flex-col gap-4 overflow-y-auto" onSubmit={handleSubmit} noValidate>
              <div className="field-group">
                <label htmlFor="task-title"> Title</label>
                <input
                  id="task-title"
                  type="text"
                  value={title}
                  onChange={(event) => {
                    setTitle(event.target.value);
                    if (error) setError("");
                  }}
                  placeholder="Enter task title..."
                  className={
                    error
                      ? "w-full border rounded-lg bg-[rgba(0,0,0,0.25)] text-[var(--text-main)] px-3 py-2 text-sm font-inherit border-[rgba(239,68,68,0.72)]"
                      : "w-full border rounded-lg bg-[rgba(0,0,0,0.25)] text-[var(--text-main)] px-3 py-2 text-sm font-inherit focus:outline-none focus:border-[rgba(140,43,238,0.8)] focus:shadow-[0_0_14px_rgba(140,43,238,0.28)]"
                  }
                />
                {error && <p className="text-[#ff9f9f] mt-1 text-sm">{error}</p>}
              </div>

              <div className="field-group">
                <label htmlFor="task-description">Description</label>
                <textarea
                  id="task-description"
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  placeholder="Enter task description..."
                  rows={5}
                  className="w-full border rounded-lg bg-[rgba(0,0,0,0.25)] text-[var(--text-main)] px-3 py-2 text-sm font-inherit resize-y min-h-[120px]"
                />
              </div>

              <div className="flex justify-end gap-2 mt-1">
                <button type="button" className="text-[var(--text-main)] bg-transparent border border-[var(--border-soft)] px-3 py-2 rounded-lg font-semibold" onClick={onClose}>
                  Cancel
                </button>
                <button type="submit" className="group relative inline-flex items-center px-3 py-2 rounded-lg font-semibold cursor-pointer text-white bg-gradient-to-r from-[var(--primary)] to-[var(--primary-strong)] shadow-[0_0_20px_rgba(140,43,238,0.45)]">
                  <span className="absolute inset-y-[-2px] left-[-30%] w-[28%] transform -skew-x-24 bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.35)] to-transparent transition-transform duration-700 group-hover:translate-x-[420%]" aria-hidden />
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
