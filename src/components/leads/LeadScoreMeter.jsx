"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const SCORE_STYLES = {
  Hot: "border-rose-500/25 bg-gradient-to-r from-rose-500/15 to-orange-500/10 text-rose-300",
  Warm: "border-amber-500/25 bg-gradient-to-r from-amber-500/15 to-orange-500/10 text-amber-300",
  Cold: "border-slate-500/25 bg-gradient-to-r from-slate-500/10 to-zinc-500/10 text-slate-400",
};

export function LeadScoreMeter({ score, aiScore, leadScore }) {
  const size = 88;
  const stroke = 6;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (aiScore / 100) * circumference;
  const isCold = leadScore === "Cold" || aiScore < 45;
  const gradientId = `score-grad-${aiScore}`;

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
              {isCold ? (
                <>
                  <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#64748b" stopOpacity="0.5" />
                </>
              ) : (
                <>
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#22d3ee" />
                </>
              )}
            </linearGradient>
          </defs>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(39,39,42,0.8)"
            strokeWidth={stroke}
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={`url(#${gradientId})`}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ type: "spring", stiffness: 60, damping: 18 }}
            style={{
              filter: isCold
                ? "none"
                : "drop-shadow(0 0 6px rgba(99,102,241,0.4))",
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-lg font-semibold tabular-nums text-white">
            {aiScore}
          </span>
          <span className="text-[9px] uppercase tracking-wider text-zinc-500">
            AI Score
          </span>
        </div>
      </div>
      <span
        className={cn(
          "rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide",
          SCORE_STYLES[score] ?? SCORE_STYLES.Cold
        )}
      >
        {score}
      </span>
    </div>
  );
}
