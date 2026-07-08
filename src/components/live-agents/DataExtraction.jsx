"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { PremiumPanel } from "@/components/ui/PremiumPanel";

const FIELDS = [
  { key: "propertyType", label: "Property Type" },
  { key: "budget", label: "Budget Threshold" },
  { key: "location", label: "Target Location" },
  { key: "timeline", label: "Timeline" },
];

function ValuePill({ value, isHighlighted }) {
  return (
    <motion.span
      animate={{
        boxShadow: isHighlighted
          ? "0 0 16px rgba(79, 70, 229, 0.25)"
          : "0 0 0px rgba(79, 70, 229, 0)",
      }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5",
        "border-indigo-500/25 bg-gradient-to-r from-indigo-500/10 via-purple-500/5 to-cyan-500/10",
        "text-[11px] font-semibold tracking-tight text-white"
      )}
    >
      {value}
    </motion.span>
  );
}

export function DataExtraction({ data = {}, highlightedKeys = [] }) {
  return (
    <PremiumPanel glow="mixed" innerClassName="p-4">
      <header className="mb-4 border-b border-zinc-800/50 pb-3">
        <h2 className="text-xs font-semibold tracking-tight text-white">
          Structured Telemetry
        </h2>
        <p className="mt-0.5 text-[11px] text-zinc-500">
          Live extraction from transcript feed
        </p>
      </header>

      <div className="divide-y divide-zinc-800/40">
        {FIELDS.map((field) => {
          const value = data[field.key];
          const isHighlighted = highlightedKeys.includes(field.key);
          const hasValue = value != null && value !== "";

          return (
            <motion.div
              key={field.key}
              animate={{
                backgroundColor: isHighlighted
                  ? "rgba(79, 70, 229, 0.08)"
                  : "rgba(0, 0, 0, 0)",
              }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="grid grid-cols-[1fr_auto] items-center gap-3 py-3 first:pt-0 last:pb-0"
            >
              <span className="text-[11px] font-medium text-zinc-500">
                {field.label}
              </span>
              {hasValue ? (
                <ValuePill value={value} isHighlighted={isHighlighted} />
              ) : (
                <span className="text-[12px] text-zinc-600">—</span>
              )}
            </motion.div>
          );
        })}
      </div>

      <p className="mt-4 border-t border-zinc-800/50 pt-3 text-[10px] leading-relaxed text-zinc-600">
        Fields populate automatically as entities are resolved from the active
        voice stream.
      </p>
    </PremiumPanel>
  );
}
