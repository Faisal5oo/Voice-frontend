"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const ACTIVITIES = [
  {
    id: 1,
    name: "Sarah Mitchell",
    route: "742 Evergreen Terrace",
    status: "qualified",
    time: "2 min ago",
  },
  {
    id: 2,
    name: "James Chen",
    route: "1200 Park Avenue #4B",
    status: "in-progress",
    time: "Live now",
  },
  {
    id: 3,
    name: "Unknown Caller",
    route: "Inbound — Main Line",
    status: "screening",
    time: "8 min ago",
  },
  {
    id: 4,
    name: "Elena Rodriguez",
    route: "Westside Listing — Route B",
    status: "qualified",
    time: "14 min ago",
  },
  {
    id: 5,
    name: "Marcus Webb",
    route: "Open House — Saturday Slot",
    status: "in-progress",
    time: "22 min ago",
  },
];

const STATUS_STYLES = {
  qualified:
    "border-emerald-900/40 bg-emerald-950/25 text-emerald-400/85",
  "in-progress":
    "border-slate-600/40 bg-slate-800/25 text-slate-300/90",
  screening:
    "border-amber-900/25 bg-amber-950/15 text-amber-500/65",
};

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.12 },
  },
};

const rowVariants = {
  hidden: { opacity: 0, y: 10 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 120, damping: 22 },
  },
};

function StatusBadge({ status }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center rounded-md border px-2 py-0.5",
        "text-[10px] font-medium capitalize tracking-wide",
        STATUS_STYLES[status] ?? STATUS_STYLES.screening
      )}
    >
      {status}
    </span>
  );
}

export function ActivityFeed() {
  return (
    <section
      aria-label="Recent lead activity"
      className={cn(
        "overflow-hidden rounded-lg",
        "border border-zinc-800/50 bg-zinc-900/40 backdrop-blur-md",
        "shadow-[0_1px_2px_rgba(0,0,0,0.24)]"
      )}
    >
      <header className="border-b border-zinc-800/50 px-4 py-3.5 sm:px-5">
        <h2 className="text-sm font-semibold tracking-tight text-white">
          Recent Lead Activity
        </h2>
        <p className="mt-0.5 text-xs text-zinc-500">
          Live and recent inbound voice capture sessions
        </p>
      </header>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="divide-y divide-zinc-800/40"
      >
        {ACTIVITIES.map((item) => (
          <motion.div
            key={item.id}
            variants={rowVariants}
            className="flex items-center justify-between gap-4 px-4 py-3 sm:px-5"
          >
            <div className="min-w-0 space-y-0.5">
              <p className="truncate text-[13px] font-medium text-white">
                {item.name}
              </p>
              <p className="truncate text-[11px] text-zinc-500">{item.route}</p>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <StatusBadge status={item.status} />
              <span className="w-16 text-right text-[11px] tabular-nums text-zinc-500">
                {item.time}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
