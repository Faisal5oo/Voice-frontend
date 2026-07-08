"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { PremiumPanel } from "@/components/ui/PremiumPanel";

function formatElapsed(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function AgentFleet({ agents, activeId, elapsed, onSelect }) {
  return (
    <PremiumPanel glow="indigo" innerClassName="p-3">
      <header className="mb-3 border-b border-zinc-800/50 pb-2.5">
        <h2 className="text-[11px] font-semibold uppercase tracking-widest text-zinc-500">
          Active Fleet
        </h2>
        <p className="mt-0.5 text-[11px] text-zinc-600">
          {agents.filter((a) => a.status === "active").length} pipeline live
        </p>
      </header>

      <div className="space-y-2">
        {agents.map((agent) => {
          const isActive = activeId === agent.id;
          const isLive = agent.status === "active";

          return (
            <motion.button
              key={agent.id}
              type="button"
              onClick={() => onSelect(agent.id)}
              animate={{ scale: isActive ? 1.01 : 1 }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
              className={cn(
                "w-full rounded-lg border px-3 py-2.5 text-left backdrop-blur-sm transition-all duration-200",
                "border-zinc-800/50 bg-zinc-900/30",
                isActive
                  ? "border-indigo-500/30 bg-indigo-500/5 shadow-[0_0_20px_rgba(79,70,229,0.08)]"
                  : "hover:border-zinc-700/60 hover:bg-zinc-900/50"
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-[12px] font-medium text-white">
                    {agent.name}
                  </p>
                  <p className="mt-0.5 text-[10px] capitalize text-zinc-500">
                    {isLive ? "Inbound session" : "Standby"}
                  </p>
                </div>

                {isLive && (
                  <motion.span
                    layout
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 140, damping: 18 }}
                    className="shrink-0 rounded-md bg-zinc-800 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-zinc-100"
                  >
                    Live
                  </motion.span>
                )}
              </div>

              {isActive && isLive && (
                <div className="mt-2 flex items-center justify-between border-t border-zinc-800/40 pt-2">
                  <span className="text-[10px] text-zinc-500">Elapsed</span>
                  <span className="font-mono text-[11px] tabular-nums text-cyan-300/90">
                    {formatElapsed(elapsed)}
                  </span>
                </div>
              )}
            </motion.button>
          );
        })}
      </div>
    </PremiumPanel>
  );
}
