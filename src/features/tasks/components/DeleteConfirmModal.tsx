import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

type DeleteConfirmModalProps = {
  open: boolean;
  taskTitle?: string;
  onCancel: () => void;
  onConfirm: () => void;
};

const secondaryButtonClass =
  "rounded-[10px] border border-border-soft bg-white/[0.04] px-[13px] py-[9px] font-semibold text-[#cfc3e7] transition duration-200 ease-out hover:-translate-y-px active:translate-y-0 max-[420px]:w-full";

const dangerButtonClass =
  "rounded-[10px] border-0 bg-[linear-gradient(90deg,var(--color-danger-start),var(--color-danger-end))] px-[13px] py-[9px] font-semibold text-white shadow-[0_0_18px_rgba(239,68,68,0.35)] transition duration-200 ease-out hover:-translate-y-px active:translate-y-0 max-[420px]:w-full";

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
          className="fixed inset-0 z-40 grid place-items-center bg-[rgba(10,6,16,0.82)] p-[14px] backdrop-blur-[4px]"
          role="dialog"
          aria-modal="true"
          onClick={onCancel}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.2 }}
        >
          <motion.div
            className="max-h-[calc(100dvh-28px)] w-full max-w-[500px] overflow-y-auto rounded-[18px] border border-border-soft bg-bg-panel p-6 text-center shadow-[0_14px_38px_rgba(0,0,0,0.45)]"
            onClick={(event) => event.stopPropagation()}
            initial={reduceMotion ? false : { opacity: 0, scale: 0.95, y: 16 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: reduceMotion ? 0 : 0.24 }}
          >
            <div className="mb-[14px] flex justify-center">
              <div className="grid h-[74px] w-[74px] place-items-center rounded-full border border-[rgba(239,68,68,0.38)] bg-[rgba(239,68,68,0.15)] font-bold text-[#ff8f8f] shadow-[0_0_24px_rgba(239,68,68,0.34)]">
                DEL
              </div>
            </div>

            <h3 className="mb-2.5 mt-0 text-[1.8rem] max-[420px]:text-[1.35rem]">Delete this task?</h3>
            <p className="m-0 leading-[1.5] text-[#b5a9ca] max-[420px]:text-[0.86rem]">
              You are about to permanently delete{" "}
              <span className="font-semibold text-white">"{taskTitle ?? "this task"}"</span>. This
              action cannot be undone.
            </p>

            <div className="mt-5 flex justify-end gap-2.5 max-[420px]:flex-col">
              <button type="button" className={secondaryButtonClass} onClick={onCancel}>
                Cancel
              </button>
              <button type="button" className={dangerButtonClass} onClick={onConfirm}>
                Delete Task
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
