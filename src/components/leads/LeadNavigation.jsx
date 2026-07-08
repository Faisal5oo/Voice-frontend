"use client";

import { motion, LayoutGroup } from "framer-motion";
import { cn } from "@/lib/utils";
import { PremiumPanel } from "@/components/ui/PremiumPanel";

const SCORE_STYLES = {
  Hot: "border-rose-500/30 bg-rose-500/10 text-rose-200",
  Warm: "border-amber-500/30 bg-amber-500/10 text-amber-200",
  Cold: "border-zinc-500/30 bg-zinc-500/10 text-zinc-300",
};

function ScoreBadge({ score }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5",
        "text-[10px] font-semibold uppercase tracking-wide",
        SCORE_STYLES[score] ?? SCORE_STYLES.Cold
      )}
    >
      {score}
    </span>
  );
}

export function LeadNavigation({ leads, selectedId, onSelect }) {
  return (
    <PremiumPanel glow="indigo" innerClassName="flex flex-col p-3">
      <header className="mb-3 border-b border-zinc-800/50 px-1 pb-3">
        <h2 className="text-xs font-semibold tracking-tight text-zinc-50">
          Lead Navigation
        </h2>
        <p className="mt-0.5 text-[11px] text-zinc-400">
          {leads.length} captured profiles
        </p>
      </header>

      <LayoutGroup>
        <div className="space-y-2">
          {leads.map((lead) => {
            const isActive = selectedId === lead.id;

            return (
              <motion.button
                key={lead.id}
                type="button"
                onClick={() => onSelect(lead.id)}
                whileHover={{ y: -2, scale: 1.01 }}
                transition={{ type: "spring", stiffness: 200, damping: 22 }}
                className={cn(
                  "relative w-full overflow-hidden rounded-lg text-left backdrop-blur-sm transition-shadow",
                  isActive
                    ? "border border-indigo-500/40 bg-zinc-900/60 shadow-[0_0_24px_rgba(99,102,241,0.12)]"
                    : "border border-zinc-800/40 bg-zinc-950/40 hover:border-zinc-700/50 hover:bg-zinc-900/40"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="lead-active-accent"
                    className="absolute bottom-2 left-0 top-2 w-[3px] rounded-l-md bg-gradient-to-b from-indigo-400 to-cyan-400 shadow-[0_0_8px_rgba(99,102,241,0.5)]"
                    transition={{ type: "spring", stiffness: 320, damping: 30 }}
                  />
                )}

                <div className="px-3.5 py-3 pl-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-semibold text-zinc-50">
                        {lead.name}
                      </p>
                      <p className="mt-0.5 truncate font-mono text-[10px] text-zinc-300">
                        {lead.id} · {lead.phone}
                      </p>
                    </div>
                    <ScoreBadge score={lead.score} />
                  </div>
                  <p className="mt-2 line-clamp-2 text-[11px] leading-relaxed text-zinc-300">
                    {lead.intent}
                  </p>
                  <p className="mt-1.5 text-[10px] text-zinc-400">{lead.date}</p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </LayoutGroup>
    </PremiumPanel>
  );
}
