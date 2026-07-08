"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronRight } from "lucide-react";
import { AgentFleet } from "@/components/live-agents/AgentFleet";
import { VoiceWaveform } from "@/components/live-agents/VoiceWaveform";
import { LiveTranscript } from "@/components/live-agents/LiveTranscript";
import { DataExtraction } from "@/components/live-agents/DataExtraction";

const AGENTS = [
  { id: "isa", name: "Inbound ISA Broker", status: "active" },
  { id: "luxury", name: "Luxury Lead Qualifier", status: "standby" },
  { id: "lease", name: "Lease Follow-Up", status: "standby" },
];

const INITIAL_EXTRACTION = {
  propertyType: null,
  budget: null,
  location: null,
  timeline: null,
};

const TRANSCRIPT_SEQUENCE = [
  {
    speaker: "caller",
    text: "Hi, I'm calling about a listing I saw online for the Westside corridor.",
    duration: 3200,
    extraction: { location: "Westside corridor" },
  },
  {
    speaker: "agent",
    text: "Of course. I can help you narrow options in that area. What type of property are you considering?",
    duration: 3800,
  },
  {
    speaker: "caller",
    text: "We're looking at single-family homes, preferably move-in ready.",
    duration: 2800,
    extraction: { propertyType: "Single-family home" },
  },
  {
    speaker: "agent",
    text: "Understood. Do you have a budget range in mind so I can filter active inventory?",
    duration: 3000,
  },
  {
    speaker: "caller",
    text: "Our budget is around $850k, maybe flexible for the right property.",
    duration: 2600,
    extraction: { budget: "$850,000" },
  },
  {
    speaker: "agent",
    text: "That's helpful. What's your target timeline for making an offer?",
    duration: 2400,
  },
  {
    speaker: "caller",
    text: "We'd like to close within the next 60 to 90 days if possible.",
    duration: 2700,
    extraction: { timeline: "60–90 days" },
  },
  {
    speaker: "agent",
    text: "Perfect. I'll route your profile to a senior broker and send comparable listings tonight.",
    duration: 3400,
  },
];

export function LiveAgentsWorkspace() {
  const [activeAgentId, setActiveAgentId] = useState("isa");
  const [elapsed, setElapsed] = useState(272);
  const [speakerState, setSpeakerState] = useState("idle");
  const [isProcessing, setIsProcessing] = useState(false);
  const [messages, setMessages] = useState([]);
  const [extraction, setExtraction] = useState(INITIAL_EXTRACTION);
  const [highlightedKeys, setHighlightedKeys] = useState([]);
  const sequenceIndex = useRef(0);
  const isPlaying = useRef(true);

  const flashExtraction = useCallback((patch) => {
    const keys = Object.keys(patch);
    setExtraction((prev) => ({ ...prev, ...patch }));
    setHighlightedKeys(keys);
    setTimeout(() => setHighlightedKeys([]), 600);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      if (activeAgentId === "isa") {
        setElapsed((value) => value + 1);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [activeAgentId]);

  useEffect(() => {
    if (!isPlaying.current) return undefined;

    let cancelled = false;
    let timeoutId;

    const playNext = () => {
      if (cancelled || sequenceIndex.current >= TRANSCRIPT_SEQUENCE.length) {
        setSpeakerState("idle");
        setIsProcessing(false);
        return;
      }

      const entry = TRANSCRIPT_SEQUENCE[sequenceIndex.current];
      const isAgent = entry.speaker === "agent";

      setIsProcessing(isAgent);
      setSpeakerState("idle");

      timeoutId = setTimeout(() => {
        if (cancelled) return;

        setIsProcessing(false);
        setSpeakerState(isAgent ? "agent-speaking" : "user-speaking");

        timeoutId = setTimeout(() => {
          if (cancelled) return;

          setMessages((prev) => [
            ...prev,
            {
              id: `${sequenceIndex.current}-${entry.speaker}`,
              speaker: entry.speaker,
              text: entry.text,
            },
          ]);

          if (entry.extraction) {
            flashExtraction(entry.extraction);
          }

          setSpeakerState("idle");
          sequenceIndex.current += 1;

          timeoutId = setTimeout(playNext, 600);
        }, entry.duration);
      }, isAgent ? 900 : 400);
    };

    const startDelay = setTimeout(playNext, 800);

    return () => {
      cancelled = true;
      clearTimeout(startDelay);
      clearTimeout(timeoutId);
    };
  }, [flashExtraction]);

  return (
    <div className="relative flex flex-col gap-4">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(49,46,129,0.35),_transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-indigo-950/40 via-zinc-950 to-zinc-950" />
        <div className="absolute -left-24 top-0 h-[480px] w-[480px] rounded-full bg-indigo-600/10 blur-3xl" />
        <div className="absolute right-0 top-1/4 h-[400px] w-[400px] rounded-full bg-cyan-600/8 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-violet-900/10 blur-3xl" />
      </div>

      <header className="flex shrink-0 items-center justify-between">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-zinc-500"
        >
          <span className="font-medium text-zinc-400">VoiceIQ</span>
          <ChevronRight className="h-3 w-3 text-zinc-600" strokeWidth={2} />
          <span className="font-medium text-white">Live Agents</span>
        </nav>
        <p className="hidden text-[11px] text-zinc-500 sm:block">
          {messages.length} utterances captured · Pipeline active
        </p>
      </header>

      <div className="grid gap-4 lg:grid-cols-[220px_minmax(0,1fr)_260px] xl:grid-cols-[240px_minmax(0,1fr)_280px]">
        <aside className="min-h-0 lg:overflow-y-auto">
          <AgentFleet
            agents={AGENTS}
            activeId={activeAgentId}
            elapsed={elapsed}
            onSelect={setActiveAgentId}
          />
        </aside>

        <section className="flex min-w-0 flex-col gap-4">
          <VoiceWaveform speakerState={speakerState} />
          <LiveTranscript messages={messages} isProcessing={isProcessing} />
        </section>

        <aside className="min-h-0 lg:overflow-y-auto">
          <DataExtraction
            data={extraction}
            highlightedKeys={highlightedKeys}
          />
        </aside>
      </div>
    </div>
  );
}
