"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { PremiumPanel } from "@/components/ui/PremiumPanel";

const BAR_COUNT = 16;
const BASELINE = 10;
const IDLE_MIN = 12;
const IDLE_MAX = 22;
const MAX_AGENT = 72;
const MAX_USER = 64;

const SPRING = { type: "spring", stiffness: 120, damping: 20 };

function heightForBar(index, speakerState, phase) {
  if (speakerState === "idle") {
    const t = (index / (BAR_COUNT - 1)) * Math.PI * 2;
    return IDLE_MIN + (IDLE_MAX - IDLE_MIN) * (0.5 + 0.5 * Math.sin(t + phase * 0.6));
  }

  const t = (index / (BAR_COUNT - 1)) * Math.PI * 2;
  const wave =
    speakerState === "agent-speaking"
      ? Math.abs(Math.cos(t + phase))
      : Math.abs(Math.sin(t + phase * 1.15));

  const max = speakerState === "agent-speaking" ? MAX_AGENT : MAX_USER;
  return BASELINE + (max - BASELINE) * wave;
}

export function VoiceWaveform({ speakerState = "idle" }) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const speed = speakerState === "idle" ? 0.04 : 0.12;
    const interval = setInterval(() => {
      setPhase((value) => value + speed);
    }, 48);

    return () => clearInterval(interval);
  }, [speakerState]);

  return (
    <PremiumPanel glow="violet" innerClassName="px-5 py-6">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-xs font-semibold tracking-tight text-white">
            Voice Spectrum
          </h2>
          <p className="mt-0.5 text-[11px] text-zinc-500">
            Conversational energy mapping
          </p>
        </div>
        <span
          className={cn(
            "rounded-md border px-2.5 py-0.5 font-mono text-[10px] capitalize",
            speakerState === "idle"
              ? "border-zinc-800/60 text-zinc-500"
              : "border-indigo-500/30 bg-indigo-500/10 text-indigo-300"
          )}
        >
          {speakerState.replace("-", " ")}
        </span>
      </div>

      <div
        className="relative flex h-[96px] items-end justify-center gap-[6px] rounded-lg border border-zinc-800/30 bg-zinc-950/40 px-4 py-3"
        role="img"
        aria-label={`Voice waveform — ${speakerState}`}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(79,70,229,0.08),_transparent_70%)]"
        />
        {Array.from({ length: BAR_COUNT }).map((_, index) => (
          <motion.div
            key={index}
            className="relative w-[3px] shrink-0 rounded-full bg-gradient-to-t from-indigo-500 via-purple-500 to-cyan-400 shadow-[0_0_12px_rgba(99,102,241,0.25)]"
            animate={{ height: heightForBar(index, speakerState, phase) }}
            transition={SPRING}
          />
        ))}
      </div>
    </PremiumPanel>
  );
}
