"use client";

import { motion } from "framer-motion";
import { PremiumPanel } from "@/components/ui/PremiumPanel";

const FUNNEL_DATA = [
  { label: "Properties Captured", value: 128, max: 150 },
  { label: "Calls Resolved", value: 94, max: 150 },
  { label: "Appointments Booked", value: 47, max: 150 },
];

const WEEKLY_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const WEEKLY_VALUES = [62, 74, 68, 88, 95, 72, 81];

export function PipelineEfficiency() {
  return (
    <PremiumPanel glow="mixed" className="h-full" innerClassName="flex h-full flex-col p-4">
      <motion.header
        animate={{ opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="mb-4 border-b border-zinc-800/50 pb-3"
      >
        <h2 className="text-xs font-semibold tracking-tight text-white">
          Live Pipeline Efficiency
        </h2>
        <p className="mt-0.5 text-[11px] text-zinc-500">
          Weekly ISA conversion telemetry
        </p>
      </motion.header>

      <div className="space-y-4">
        {FUNNEL_DATA.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              type: "spring",
              stiffness: 120,
              damping: 22,
              delay: 0.1 + index * 0.08,
            }}
          >
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-[11px] text-zinc-500">{item.label}</span>
              <span className="font-mono text-[11px] font-semibold tabular-nums text-white">
                {item.value}
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-zinc-900/80">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(item.value / item.max) * 100}%` }}
                transition={{
                  type: "spring",
                  stiffness: 80,
                  damping: 18,
                  delay: 0.2 + index * 0.1,
                }}
                className="h-full rounded-full bg-gradient-to-r from-indigo-600 via-purple-500 to-cyan-400 shadow-[0_0_12px_rgba(99,102,241,0.3)]"
              />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-5 flex-1 border-t border-zinc-800/50 pt-4">
        <p className="mb-3 text-[10px] font-medium uppercase tracking-widest text-zinc-600">
          Daily throughput
        </p>
        <motion.div
          animate={{ y: [0, -2, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-[100px] items-end justify-between gap-1.5"
        >
          {WEEKLY_VALUES.map((value, index) => (
            <div key={WEEKLY_DAYS[index]} className="flex flex-1 flex-col items-center gap-1.5">
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${(value / 100) * 72}px` }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 20,
                  delay: 0.3 + index * 0.06,
                }}
                className="w-full rounded-t-sm bg-gradient-to-t from-indigo-600 to-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.2)]"
              />
              <span className="text-[9px] text-zinc-600">{WEEKLY_DAYS[index]}</span>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.p
        animate={{ opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="mt-3 text-center text-[10px] text-zinc-600"
      >
        Agents processing · Auto-sync active
      </motion.p>
    </PremiumPanel>
  );
}
