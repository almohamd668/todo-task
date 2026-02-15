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

const filterTabBaseClass =
  "inline-flex items-center gap-1.5 whitespace-nowrap rounded-[9px] border-0 bg-transparent px-2.5 py-[7px] font-medium text-text-muted transition duration-150 ease-out hover:text-text-main focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50";

const filterTabActiveClass =
  "bg-[rgba(140,43,238,0.26)] text-text-main shadow-[0_0_14px_rgba(140,43,238,0.24)]";

export function TaskFilterTabs({ activeFilter, onChange, stats }: TaskFilterTabsProps) {
  return (
    <div
      className="inline-flex max-w-full gap-1.5 overflow-x-auto rounded-xl border border-border-soft bg-black/20 p-1"
      role="tablist"
      aria-label="Task filter"
    >
      {filters.map((filter) => {
        const isActive = activeFilter === filter.value;
        return (
          <button
            key={filter.value}
            type="button"
            className={`${filterTabBaseClass} ${isActive ? filterTabActiveClass : ""}`}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(filter.value)}
          >
            <span>{filter.label}</span>
            <span className="min-w-[22px] rounded-full bg-white/10 px-1.5 py-px text-center text-[0.72rem]">
              {stats[filter.statKey]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
