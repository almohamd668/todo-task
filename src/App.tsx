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
    <div className="app-shell">
      <motion.aside
        className={["sidebar", "glass-panel", isSidebarCollapsed ? "is-collapsed" : ""]
          .filter(Boolean)
          .join(" ")}
        initial={false}
        animate={{ width: isSidebarCollapsed ? 92 : 272 }}
        transition={sidebarTransition}
      >
        <div className="logo-strip">
          <button
            type="button"
            className="logo-badge logo-button"
            onClick={() => setIsSidebarCollapsed((prev) => !prev)}
            aria-label={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            N
          </button>
          <div className="logo-copy">
            <p className="logo-title">NeonTask</p>
            <p className="logo-subtitle">Todo Console</p>
          </div>
        </div>

        <nav className="nav-list" aria-label="Sidebar">
          {navItems.map((item) => (
            <button
              key={item}
              type="button"
              className={activeNavItem === item ? "nav-item is-active" : "nav-item"}
              aria-current={activeNavItem === item ? "page" : undefined}
              onClick={() => setActiveNavItem(item)}
            >
              <span className="nav-dot" />
              <span className="nav-label">{item}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <p className="sidebar-user">Operator: Task Admin</p>
        </div>
      </motion.aside>

      <main className="dashboard">
        <header className="dashboard-header">
          <div>
            <h1>Dashboard</h1>
            <p>{todayLabel}</p>
          </div>
          <button
            type="button"
            className="btn btn-primary header-add-btn"
            onClick={() => setIsCreateOpen(true)}
          >
            + Add New Task
          </button>
        </header>

        <StatsBar stats={stats} />

        <section className="tasks-section">
          <div className="tasks-topbar">
            <h2>My Tasks</h2>
            <TaskFilterTabs activeFilter={activeFilter} stats={stats} onChange={setFilter} />
          </div>
          <div className="tasks-scroll">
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
        className="floating-add-btn"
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
