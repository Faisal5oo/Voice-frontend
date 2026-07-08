"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { PremiumPanel } from "@/components/ui/PremiumPanel";
import { PipelineEfficiency } from "@/components/dashboard/PipelineEfficiency";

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
  {
    id: 6,
    name: "Priya Kapoor",
    route: "Riverside Condo — Unit 12A",
    status: "qualified",
    time: "31 min ago",
  },
  {
    id: 7,
    name: "David Okonkwo",
    route: "Northgate Commercial Lot",
    status: "screening",
    time: "45 min ago",
  },
  {
    id: 8,
    name: "Lisa Hartman",
    route: "Maple Creek Estate",
    status: "in-progress",
    time: "1 hr ago",
  },
];

const STATUS_STYLES = {
  qualified:
    "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",
  "in-progress":
    "border-indigo-500/25 bg-indigo-500/10 text-indigo-300",
  screening:
    "border-amber-500/20 bg-amber-500/10 text-amber-400/80",
};

const STATUS_LABELS = {
  qualified: "Qualified",
  "in-progress": "In-Progress",
  screening: "Screening",
};

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};

const rowVariants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 200, damping: 22 },
  },
};

function StatusBadge({ status }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5",
        "text-[10px] font-medium tracking-wide",
        STATUS_STYLES[status] ?? STATUS_STYLES.screening
      )}
    >
      {STATUS_LABELS[status] ?? status}
    </span>
  );
}

function LeadStream() {
  return (
    <PremiumPanel
      glow="cyan"
      className="h-full min-h-[400px]"
      innerClassName="flex h-full flex-col"
    >
      <header className="shrink-0 border-b border-zinc-800/50 px-4 py-3.5 sm:px-5">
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
        className="cyber-scroll h-[400px] overflow-y-auto"
      >
        <div className="divide-y divide-zinc-800/40">
          {ACTIVITIES.map((item) => (
            <motion.div
              key={item.id}
              variants={rowVariants}
              className="group flex items-center justify-between gap-4 px-4 py-3.5 transition-colors hover:bg-indigo-500/[0.03] sm:px-5"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-medium text-white">
                  {item.name}
                </p>
                <p className="mt-0.5 truncate text-[11px] text-zinc-500">
                  {item.route}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-3">
                <StatusBadge status={item.status} />
                <span className="w-[4.5rem] text-right text-[11px] tabular-nums text-zinc-500">
                  {item.time}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </PremiumPanel>
  );
}

export function ActivityFeed() {
  return (
    <section
      aria-label="Pipeline operations"
      className="grid gap-4 lg:grid-cols-[minmax(0,65%)_minmax(0,35%)]"
    >
      <LeadStream />
      <PipelineEfficiency />
    </section>
  );
}
