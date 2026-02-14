import type { TaskFilter, TaskStats } from "../types";

type TaskFilterTabsProps = {
  activeFilter: TaskFilter;
  stats: TaskStats;
  onChange: (filter: TaskFilter) => void;
};

const filters: Array<{ value: TaskFilter; label: string; statKey: keyof TaskStats }> = [
  { value: "all", label: "All", statKey: "total" },
  { value: "uncompleted", label: "Active", statKey: "uncompleted" },
  { value: "completed", label: "Completed", statKey: "completed" },
];

export function TaskFilterTabs({ activeFilter, onChange, stats }: TaskFilterTabsProps) {
  return (
    <div className="inline-flex gap-2 border border-[var(--border-soft)] rounded-xl p-1 bg-[rgba(0,0,0,0.2)] overflow-x-auto max-w-full" role="tablist" aria-label="Task filter">
      {filters.map((filter) => {
        const isActive = activeFilter === filter.value;
        return (
          <button
            key={filter.value}
            type="button"
            className={
              isActive
                ? "rounded-lg px-3 py-1 cursor-pointer text-[var(--text-main)] inline-flex items-center gap-1 font-medium transition-colors duration-150 bg-[rgba(140,43,238,0.26)] shadow-[0_0_14px_rgba(140,43,238,0.24)]"
                : "rounded-lg px-3 py-1 cursor-pointer text-[var(--text-muted)] inline-flex items-center gap-1 font-medium transition-colors duration-150 hover:text-[var(--text-main)]"
            }
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(filter.value)}
          >
            <span>{filter.label}</span>
            <span className="min-w-[22px] rounded-full text-[0.72rem] text-center px-1 bg-[rgba(255,255,255,0.08)]">{stats[filter.statKey]}</span>
          </button>
        );
      })}
    </div>
  );
}
