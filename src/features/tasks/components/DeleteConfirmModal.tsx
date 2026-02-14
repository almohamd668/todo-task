import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

type DeleteConfirmModalProps = {
  open: boolean;
  taskTitle?: string;
  onCancel: () => void;
  onConfirm: () => void;
};

export function DeleteConfirmModal({
  open,
  taskTitle,
  onCancel,
  onConfirm,
}: DeleteConfirmModalProps) {
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-40 grid place-items-center bg-[rgba(10,6,16,0.82)] backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          onClick={onCancel}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.2 }}
        >
          <motion.div
            className="w-full max-w-[500px] p-6 text-center border border-[var(--border-soft)] rounded-xl bg-[var(--bg-panel)] shadow-[0_14px_38px_rgba(0,0,0,0.45)]"
            onClick={(event) => event.stopPropagation()}
            initial={reduceMotion ? false : { opacity: 0, scale: 0.95, y: 16 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: reduceMotion ? 0 : 0.24 }}
          >
            <div className="flex justify-center mb-3">
              <div className="w-[74px] h-[74px] grid place-items-center rounded-full border border-[rgba(239,68,68,0.38)] text-[#ff8f8f] bg-[rgba(239,68,68,0.15)] shadow-[0_0_24px_rgba(239,68,68,0.34)] font-bold">
                DEL
              </div>
            </div>

            <h3 className="m-0 mb-2 text-2xl">Delete this task?</h3>
            <p className="m-0 text-[#b5a9ca] leading-6">
              You are about to permanently delete <span className="text-white font-semibold">"{taskTitle ?? "this task"}"</span>. This action cannot be undone.
            </p>

            <div className="flex justify-end gap-2 mt-4">
              <button type="button" className="text-[var(--text-main)] bg-transparent border border-[var(--border-soft)] px-3 py-2 rounded-lg font-semibold" onClick={onCancel}>
                Cancel
              </button>
              <button type="button" className="inline-flex items-center px-3 py-2 rounded-lg font-semibold text-white bg-gradient-to-r from-[var(--danger-start)] to-[var(--danger-end)] shadow-[0_0_18px_rgba(239,68,68,0.35)]" onClick={onConfirm}>
                Delete Task
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
