"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { PremiumPanel } from "@/components/ui/PremiumPanel";
import { LeadScoreMeter } from "@/components/leads/LeadScoreMeter";

const REQUIREMENT_FIELDS = [
  { key: "budget", label: "Budget" },
  { key: "location", label: "Target Location" },
  { key: "timeline", label: "Preferred Move-in Timeline" },
];

const ARCHITECTURE_FIELDS = [
  { key: "pipelineInstance", label: "Pipeline Instance" },
  { key: "callDuration", label: "Call Duration" },
  { key: "callTimestamp", label: "Call Timestamp" },
  { key: "agentId", label: "Agent ID" },
];

function CallArchitectureMatrix({ architecture }) {
  return (
    <PremiumPanel glow="indigo" innerClassName="p-4">
      <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-zinc-400">
        Call Architecture Matrix
      </h3>
      <div className="grid grid-cols-2 gap-3">
        {ARCHITECTURE_FIELDS.map((field) => (
          <div
            key={field.key}
            className="rounded-lg border border-zinc-800/40 bg-zinc-900/30 px-3 py-2.5"
          >
            <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-400">
              {field.label}
            </p>
            <p className="mt-1 text-[12px] font-medium text-zinc-200">
              {architecture[field.key]}
            </p>
          </div>
        ))}
      </div>
    </PremiumPanel>
  );
}

function SentimentAnalysis({ sentiment, isCold }) {
  return (
    <PremiumPanel glow="mixed" innerClassName="p-4">
      <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-zinc-400">
        Behavioral & Sentiment Analysis
      </h3>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
        <div className="flex-1">
          <p className="mb-1.5 text-[10px] font-medium uppercase tracking-wider text-zinc-400">
            Caller Sentiment Indicator
          </p>
          <span
            className={cn(
              "inline-flex rounded-full border px-3 py-1 text-[11px] font-medium",
              isCold
                ? "border-amber-500/20 bg-amber-500/8 text-amber-200/80"
                : "border-emerald-500/20 bg-emerald-500/8 text-emerald-200/90"
            )}
          >
            {sentiment.callerSentiment}
          </span>
        </div>
        <div className="flex-1">
          <p className="mb-1.5 text-[10px] font-medium uppercase tracking-wider text-zinc-400">
            Conversion Velocity
          </p>
          <span className="inline-flex rounded-full border border-indigo-500/20 bg-indigo-500/8 px-3 py-1 text-[11px] font-medium text-indigo-200/90">
            {sentiment.conversionVelocity}
          </span>
        </div>
      </div>
    </PremiumPanel>
  );
}

function ActionItemsChecklist({ items }) {
  return (
    <PremiumPanel glow="cyan" innerClassName="p-4">
      <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-zinc-400">
        Automated Post-Call Action Items
      </h3>
      <ul className="space-y-2.5">
        {items.map((item, index) => (
          <motion.li
            key={item}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 22,
              delay: index * 0.05,
            }}
            className="flex items-start gap-2.5"
          >
            <Check
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400"
              strokeWidth={2.5}
            />
            <span className="text-[12px] leading-relaxed text-zinc-200">
              {item}
            </span>
          </motion.li>
        ))}
      </ul>
    </PremiumPanel>
  );
}

function RequirementsPanel({ lead }) {
  const isCold = lead.score === "Cold" || lead.aiScore < 45;
  const showFriction = isCold && lead.frictionPoint;

  return (
    <div className="space-y-4">
      <PremiumPanel glow="mixed" innerClassName="p-4">
        <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-zinc-400">
          Gathered Requirements
        </h3>
        <div className="divide-y divide-zinc-800/40">
          {REQUIREMENT_FIELDS.map((field) => (
            <div
              key={field.key}
              className="grid grid-cols-[1fr_auto] items-center gap-3 py-2.5 first:pt-0 last:pb-0"
            >
              <span className="text-[11px] text-zinc-400">{field.label}</span>
              <span className="text-right text-[12px] font-medium text-zinc-100">
                {lead.requirements[field.key]}
              </span>
            </div>
          ))}
        </div>
      </PremiumPanel>

      <CallArchitectureMatrix architecture={lead.callArchitecture} />
      <SentimentAnalysis sentiment={lead.sentiment} isCold={isCold} />
      <ActionItemsChecklist items={lead.actionItems} />

      {showFriction && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 120, damping: 22 }}
          className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4"
        >
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-widest text-amber-300">
            AI Friction Diagnosis
          </p>
          <p className="text-[12px] leading-relaxed text-amber-100/80">
            {lead.frictionPoint}
          </p>
        </motion.div>
      )}
    </div>
  );
}

function TranscriptMessage({ message }) {
  const isCaller = message.speaker === "caller";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 200, damping: 22 }}
      className={cn("flex w-full", isCaller ? "justify-start" : "justify-end")}
    >
      {isCaller ? (
        <div className="relative max-w-[88%]">
          <div
            aria-hidden
            className="absolute bottom-2 left-0 top-2 w-[2px] rounded-full bg-gradient-to-b from-indigo-500/60 to-transparent"
          />
          <div className="rounded-lg border border-zinc-800/50 bg-zinc-900/50 py-2 pl-3.5 pr-3 backdrop-blur-sm">
            <p className="mb-0.5 text-[10px] font-medium uppercase tracking-wider text-zinc-400">
              Caller
            </p>
            <p className="text-[12px] leading-relaxed text-zinc-100">
              {message.text}
            </p>
          </div>
        </div>
      ) : (
        <div className="max-w-[88%] rounded-lg border border-indigo-500/15 bg-zinc-950/50 px-3 py-2 text-right">
          <p className="mb-0.5 text-[10px] font-medium uppercase tracking-wider text-indigo-300/80">
            AI Voice Agent
          </p>
          <p className="text-[12px] font-medium leading-relaxed text-zinc-50">
            {message.text}
          </p>
        </div>
      )}
    </motion.div>
  );
}

function TranscriptHistory({ messages }) {
  return (
    <PremiumPanel glow="cyan" innerClassName="flex flex-col">
      <header className="shrink-0 border-b border-zinc-800/50 px-4 py-3">
        <h3 className="text-xs font-semibold tracking-tight text-zinc-50">
          Historic Transcript
        </h3>
        <p className="mt-0.5 text-[11px] text-zinc-400">
          Full conversation capture log
        </p>
      </header>

      <div className="cyber-scroll h-[320px] min-h-[320px] max-h-[320px] space-y-3 overflow-y-auto px-4 py-4">
        {messages.map((message) => (
          <TranscriptMessage key={message.id} message={message} />
        ))}
      </div>
    </PremiumPanel>
  );
}

export function LeadDossier({ lead }) {
  return (
    <motion.div
      key={lead.id}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ type: "spring", stiffness: 120, damping: 22 }}
      className="space-y-4"
    >
      <PremiumPanel glow="indigo" innerClassName="p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-widest text-zinc-400">
              AI Intelligence Dossier
            </p>
            <h2 className="mt-1 text-xl font-semibold tracking-tight text-zinc-50">
              {lead.name}
            </h2>
            <p className="mt-1 font-mono text-[11px] text-zinc-300">
              {lead.id} · {lead.phone}
            </p>
            <p className="mt-2 max-w-lg text-[12px] leading-relaxed text-zinc-300">
              {lead.intent}
            </p>
          </div>
          <LeadScoreMeter
            score={lead.score}
            aiScore={lead.aiScore}
            leadScore={lead.score}
          />
        </div>
      </PremiumPanel>

      <RequirementsPanel lead={lead} />
      <TranscriptHistory messages={lead.transcript} />
    </motion.div>
  );
}
