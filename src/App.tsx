import { useCallback, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { TaskFormModal } from "./features/tasks/components/TaskFormModal";
import { DeleteConfirmModal } from "./features/tasks/components/DeleteConfirmModal";
import { TaskFilterTabs } from "./features/tasks/components/TaskFilterTabs";
import { TaskList } from "./features/tasks/components/TaskList";
import { StatsBar } from "./features/tasks/components/StatsBar";
import { useTasks } from "./features/tasks/hooks/useTasks";
import type { NewTaskInput } from "./features/tasks/types";

const navItems = ["Dashboard", "Projects", "Calendar", "Analytics"] as const;
type NavItem = (typeof navItems)[number];

const primaryButtonClass =
  "relative overflow-hidden rounded-[10px] border-0 bg-[linear-gradient(90deg,var(--color-primary),var(--color-primary-strong))] px-[13px] py-[9px] font-semibold text-white shadow-[0_0_20px_rgba(140,43,238,0.45)] transition duration-200 ease-out hover:-translate-y-px active:translate-y-0 after:pointer-events-none after:absolute after:-bottom-0.5 after:-left-[30%] after:-top-0.5 after:w-[28%] after:skew-x-[-24deg] after:bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.35),transparent)] after:content-[''] after:transition-transform after:duration-700 hover:after:translate-x-[420%]";

const navButtonBaseClass =
  "flex w-full items-center gap-2.5 rounded-xl border border-transparent bg-transparent px-3 py-[11px] transition duration-200 ease-out";

const navButtonInactiveClass = "text-text-muted hover:bg-white/4 hover:text-text-main";
const navButtonActiveClass =
  "border-[rgba(140,43,238,0.48)] bg-[rgba(140,43,238,0.19)] text-text-main shadow-[0_0_18px_rgba(140,43,238,0.22)]";

export default function App() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [activeNavItem, setActiveNavItem] = useState<NavItem>("Dashboard");
  const reduceMotion = useReducedMotion();

  const {
    filteredTasks,
    activeFilter,
    setFilter,
    addTask,
    toggleTask,
    requestDelete,
    confirmDelete,
    cancelDelete,
    deleteCandidate,
    stats,
  } = useTasks();

  const todayLabel = useMemo(
    () =>
      new Date().toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
      }),
    []
  );

  const handleCreateTask = useCallback(
    (input: NewTaskInput) => {
      return addTask(input);
    },
    [addTask]
  );

  const sidebarTransition = reduceMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 280, damping: 30 };

  return (
    <div className="relative flex min-h-screen overflow-x-hidden">
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_24%_20%,rgba(169,91,242,0.13)_0,transparent_45%),radial-gradient(circle_at_80%_75%,rgba(0,217,255,0.08)_0,transparent_35%)]"
      />

      <motion.aside
        className="relative z-20 hidden h-screen flex-col overflow-hidden border-r border-border-soft bg-bg-panel p-5 backdrop-blur-[14px] lg:sticky lg:top-0 lg:flex"
        initial={false}
        animate={{ width: isSidebarCollapsed ? 92 : 272 }}
        transition={sidebarTransition}
      >
        <div
          className={[
            "mb-6 flex items-center gap-2.5",
            isSidebarCollapsed ? "justify-center" : "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          <button
            type="button"
            className="grid h-[42px] w-[42px] place-items-center rounded-xl border-0 bg-[linear-gradient(135deg,var(--color-primary),#6620b0)] font-bold text-white shadow-[0_0_22px_rgba(140,43,238,0.45)]"
            onClick={() => setIsSidebarCollapsed((prev) => !prev)}
            aria-label={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            N
          </button>
          {!isSidebarCollapsed && (
            <div className="min-w-0 flex-1">
              <p className="m-0 text-base font-bold">NeonTask</p>
              <p className="mt-0.5 text-xs text-text-muted">Todo Console</p>
            </div>
          )}
        </div>

        <nav className="flex flex-col gap-2" aria-label="Sidebar">
          {navItems.map((item) => {
            const isActive = activeNavItem === item;

            return (
              <button
                key={item}
                type="button"
                className={[
                  navButtonBaseClass,
                  isSidebarCollapsed ? "justify-center" : "",
                  isActive ? navButtonActiveClass : navButtonInactiveClass,
                ]
                  .filter(Boolean)
                  .join(" ")}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setActiveNavItem(item)}
              >
                <span className="h-2 w-2 shrink-0 rounded-full bg-cyan shadow-[0_0_10px_rgba(0,217,255,0.8)]" />
                {!isSidebarCollapsed && <span className="text-[0.92rem] font-medium">{item}</span>}
              </button>
            );
          })}
        </nav>

        <div className="mt-auto border-t border-border-soft pt-[18px]">
          {!isSidebarCollapsed && (
            <p className="m-0 text-xs text-text-muted">Operator: Task Admin</p>
          )}
        </div>
      </motion.aside>

      <main className="relative z-10 flex min-h-screen min-w-0 flex-1 flex-col overflow-y-auto px-3.5 pb-[92px] pt-5 max-[420px]:px-2.5 max-[420px]:pb-[86px] max-[420px]:pt-3.5 md:px-5 md:pb-10 md:pt-[26px] lg:h-screen lg:overflow-hidden lg:px-6 lg:pb-5 lg:pt-8">
        <header className="mb-5 flex items-center justify-between gap-2.5">
          <div>
            <h1 className="m-0 text-[1.75rem] tracking-[0.01em]">Dashboard</h1>
            <p className="mt-[5px] text-[0.9rem] text-text-muted">{todayLabel}</p>
          </div>
          <button
            type="button"
            className={`${primaryButtonClass} hidden md:inline-flex`}
            onClick={() => setIsCreateOpen(true)}
          >
            + Add New Task
          </button>
        </header>

        <StatsBar stats={stats} />

        <section className="mt-6 block lg:mt-5 lg:flex lg:min-h-0 lg:flex-1 lg:flex-col">
          <div className="mb-3 flex flex-col items-start gap-2.5 md:flex-row md:items-center md:justify-between">
            <h2 className="m-0 text-[1.55rem] leading-[1.1]">My Tasks</h2>
            <TaskFilterTabs activeFilter={activeFilter} stats={stats} onChange={setFilter} />
          </div>
          <div className="w-full overflow-visible pr-0.5 max-[420px]:max-h-[52vh] max-[420px]:overflow-y-auto max-[420px]:overscroll-contain lg:flex-1 lg:min-h-0 lg:overflow-y-auto lg:pr-1">
            <TaskList
              tasks={filteredTasks}
              activeFilter={activeFilter}
              onToggle={toggleTask}
              onRequestDelete={requestDelete}
              onCreate={() => setIsCreateOpen(true)}
            />
          </div>
        </section>
      </main>

      <button
        type="button"
        className="fixed bottom-3.5 right-3.5 z-[15] flex h-[52px] w-[52px] items-center justify-center rounded-full border-0 bg-[linear-gradient(135deg,var(--color-primary),var(--color-primary-strong))] text-[2rem] leading-none text-white shadow-[0_0_18px_rgba(140,43,238,0.5)] min-[1180px]:hidden"
        onClick={() => setIsCreateOpen(true)}
        aria-label="Add task"
      >
        +
      </button>

      <TaskFormModal
        open={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onSubmit={handleCreateTask}
      />

      <DeleteConfirmModal
        open={Boolean(deleteCandidate)}
        taskTitle={deleteCandidate?.title}
        onCancel={cancelDelete}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
