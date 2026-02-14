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

export function StatsBar({ stats }: StatsBarProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="grid gap-3 grid-cols-1 md:grid-cols-3" aria-label="Task statistics">
      {cards.map((card, index) => (
        <motion.article
          key={card.key}
          className={`relative overflow-hidden border border-[var(--border-soft)] rounded-xl p-3 transition ${
            card.tone === 'primary' ? 'border-[rgba(158,82,240,0.55)] bg-[linear-gradient(130deg,_rgba(70,26,109,0.7),_rgba(22,10,36,0.7))]' : ''
          } ${card.tone === 'cyan' ? 'border-[rgba(0,217,255,0.45)] bg-[linear-gradient(130deg,_rgba(14,47,77,0.7),_rgba(14,12,42,0.72))]' : ''} ${card.tone === 'violet' ? 'border-[rgba(184,128,255,0.45)] bg-[linear-gradient(130deg,_rgba(53,24,86,0.7),_rgba(18,10,36,0.72))]' : ''}`}
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.22, delay: reduceMotion ? 0 : index * 0.05 }}
          whileHover={reduceMotion ? undefined : { y: -3 }}
        >
          <span
            className={
              `absolute -top-4 -right-4 w-[92px] h-[92px] rounded-full opacity-16 pointer-events-none ` +
              (card.tone === 'primary'
                ? 'bg-[radial-gradient(circle,_rgba(140,43,238,0.9),_transparent_65%)]'
                : card.tone === 'cyan'
                ? 'bg-[radial-gradient(circle,_rgba(0,217,255,0.9),_transparent_65%)]'
                : 'bg-[radial-gradient(circle,_rgba(184,128,255,0.9),_transparent_65%)]')
            }
            aria-hidden
          />
          <p className="m-0 text-[var(--text-muted)] font-semibold">{card.label}</p>
          <p className="m-0 mt-2 text-2xl font-bold leading-tight">{stats[card.key]}</p>
          <p className="m-0 text-[var(--cyan)] text-sm">{card.helper}</p>
        </motion.article>
      ))}
    </section>
  );
}
