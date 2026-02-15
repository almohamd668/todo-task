import { motion, useReducedMotion } from "framer-motion";
import type { TaskStats } from "../types";

type StatsBarProps = {
  stats: TaskStats;
};

type StatCard = {
  key: keyof TaskStats;
  label: string;
  helper: string;
  tone: "primary" | "cyan" | "violet";
};

const cards: StatCard[] = [
  { key: "total", label: "Total Tasks", helper: "Full backlog overview", tone: "primary" },
  { key: "uncompleted", label: "In Progress", helper: "Tasks still open", tone: "cyan" },
  { key: "completed", label: "Completed", helper: "Closed and archived", tone: "violet" },
];

const statCardToneClass: Record<StatCard["tone"], string> = {
  primary:
    "border-[rgba(158,82,240,0.55)] bg-[linear-gradient(130deg,rgba(70,26,109,0.7),rgba(22,10,36,0.7))] after:bg-[radial-gradient(circle,rgba(140,43,238,0.9),transparent_65%)]",
  cyan: "border-[rgba(0,217,255,0.45)] bg-[linear-gradient(130deg,rgba(14,47,77,0.7),rgba(14,12,42,0.72))] after:bg-[radial-gradient(circle,rgba(0,217,255,0.9),transparent_65%)]",
  violet:
    "border-[rgba(184,128,255,0.45)] bg-[linear-gradient(130deg,rgba(53,24,86,0.7),rgba(18,10,36,0.72))] after:bg-[radial-gradient(circle,rgba(184,128,255,0.9),transparent_65%)]",
};

const statCardBaseClass =
  "relative overflow-hidden rounded-[14px] border p-3 transition-[border-color,box-shadow] duration-200 ease-out hover:border-[rgba(140,43,238,0.45)] hover:shadow-[0_0_22px_rgba(140,43,238,0.2)] after:pointer-events-none after:absolute after:-right-[18px] after:-top-[18px] after:h-[92px] after:w-[92px] after:rounded-full after:opacity-15 after:content-[''] max-[420px]:rounded-xl max-[420px]:p-2.5";

export function StatsBar({ stats }: StatsBarProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="grid grid-cols-1 gap-3 max-[420px]:gap-[9px] md:grid-cols-3" aria-label="Task statistics">
      {cards.map((card, index) => (
        <motion.article
          key={card.key}
          className={`${statCardBaseClass} ${statCardToneClass[card.tone]}`}
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.22, delay: reduceMotion ? 0 : index * 0.05 }}
          whileHover={reduceMotion ? undefined : { y: -3 }}
        >
          <p className="m-0 text-[1.02rem] font-semibold text-text-muted">{card.label}</p>
          <p className="my-[7px] text-[1.65rem] leading-[1.05] font-bold max-[420px]:text-[1.45rem]">
            {stats[card.key]}
          </p>
          <p className="m-0 text-[0.81rem] text-cyan">{card.helper}</p>
        </motion.article>
      ))}
    </section>
  );
}
