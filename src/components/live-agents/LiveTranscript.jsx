"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { PremiumPanel } from "@/components/ui/PremiumPanel";

const MESSAGE_SPRING = { type: "spring", stiffness: 200, damping: 22 };
const SCROLL_BUFFER = 40;

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1 px-1 py-2" aria-label="Processing">
      {[0, 1, 2].map((index) => (
        <motion.span
          key={index}
          className="h-1.5 w-1.5 rounded-full bg-zinc-600"
          animate={{ opacity: [0.25, 0.7, 0.25] }}
          transition={{
            duration: 1.1,
            repeat: Infinity,
            delay: index * 0.18,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

function TranscriptMessage({ message }) {
  const isCaller = message.speaker === "caller";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={MESSAGE_SPRING}
      className={cn("flex w-full", isCaller ? "justify-start" : "justify-end")}
    >
      {isCaller ? (
        <div className="relative max-w-[88%] sm:max-w-[78%]">
          <div
            aria-hidden
            className="absolute bottom-2 left-0 top-2 w-[2px] rounded-full bg-gradient-to-b from-indigo-500/80 to-indigo-500/20"
          />
          <div className="rounded-lg border border-zinc-800/80 bg-zinc-900/40 py-2.5 pl-4 pr-3 backdrop-blur-sm">
            <p className="mb-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500">
              Caller
            </p>
            <p className="text-[13px] leading-relaxed text-zinc-100">
              {message.text}
            </p>
          </div>
        </div>
      ) : (
        <div className="relative max-w-[88%] overflow-hidden rounded-lg sm:max-w-[78%]">
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(79,70,229,0.18),_transparent_55%),radial-gradient(ellipse_at_bottom_left,_rgba(6,182,212,0.12),_transparent_50%)]"
          />
          <div className="relative border border-indigo-500/20 bg-zinc-950/60 px-3 py-2.5 text-right backdrop-blur-sm">
            <p className="mb-1 text-[10px] font-medium uppercase tracking-wider text-indigo-300/80">
              AI Voice Agent
            </p>
            <p className="bg-gradient-to-r from-white to-zinc-200 bg-clip-text text-[13px] font-medium leading-relaxed text-transparent">
              {message.text}
            </p>
          </div>
        </div>
      )}
    </motion.div>
  );
}

function isScrolledUp(container) {
  if (!container) return false;
  const { scrollTop, clientHeight, scrollHeight } = container;
  return scrollTop + clientHeight < scrollHeight - SCROLL_BUFFER;
}

function LiveUpdatePill({ onClick }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
      className={cn(
        "absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 cursor-pointer items-center gap-2",
        "rounded-full border border-indigo-500/30 bg-zinc-950/80 px-4 py-1.5",
        "text-xs text-zinc-200 backdrop-blur-md",
        "shadow-[0_0_20px_rgba(79,70,229,0.15)] transition-all",
        "hover:border-indigo-500/50 hover:shadow-[0_0_24px_rgba(79,70,229,0.22)]"
      )}
    >
      <motion.span
        className="h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-indigo-400 to-cyan-400"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
      />
      <span>↓ New transcripts below</span>
    </motion.button>
  );
}

export function LiveTranscript({ messages = [], isProcessing = false }) {
  const scrollRef = useRef(null);
  const messagesEndRef = useRef(null);
  const prevMessageCountRef = useRef(0);
  const [isUserScrolledUp, setIsUserScrolledUp] = useState(false);
  const [hasNewBelow, setHasNewBelow] = useState(false);

  const scrollToBottom = useCallback((behavior = "smooth") => {
    messagesEndRef.current?.scrollIntoView({ behavior, block: "end" });
    setIsUserScrolledUp(false);
    setHasNewBelow(false);
    prevMessageCountRef.current = messages.length;
  }, [messages.length]);

  const handleScroll = useCallback(() => {
    const container = scrollRef.current;
    if (!container) return;

    const scrolledUp = isScrolledUp(container);
    setIsUserScrolledUp(scrolledUp);

    if (!scrolledUp) {
      setHasNewBelow(false);
      prevMessageCountRef.current = messages.length;
    }
  }, [messages.length]);

  useEffect(() => {
    const container = scrollRef.current;
    const messageCountIncreased = messages.length > prevMessageCountRef.current;
    const userPinnedToBottom = container ? !isScrolledUp(container) : true;

    if (messageCountIncreased || isProcessing) {
      if (userPinnedToBottom && !isUserScrolledUp) {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
        setHasNewBelow(false);
        prevMessageCountRef.current = messages.length;
      } else if (messageCountIncreased) {
        setHasNewBelow(true);
      }
    }

    if (messageCountIncreased) {
      prevMessageCountRef.current = messages.length;
    }
  }, [messages, isProcessing, isUserScrolledUp]);

  const showLivePill =
    isUserScrolledUp && (hasNewBelow || isProcessing) && messages.length > 0;

  return (
    <PremiumPanel
      glow="cyan"
      className="flex h-[520px] max-h-[520px] flex-col"
      innerClassName="flex h-full flex-col"
    >
      <header className="shrink-0 border-b border-zinc-800/50 px-4 py-3">
        <h2 className="text-xs font-semibold tracking-tight text-white">
          Live Transcript
        </h2>
        <p className="mt-0.5 text-[11px] text-zinc-500">
          Real-time speech stream · Inbound ISA Broker
        </p>
      </header>

      <div className="relative min-h-0 flex-1">
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="transcript-scroll h-full space-y-3 overflow-y-auto px-4 py-4"
        >
          <AnimatePresence initial={false} mode="popLayout">
            {messages.map((message) => (
              <TranscriptMessage key={message.id} message={message} />
            ))}
          </AnimatePresence>

          {isProcessing && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={MESSAGE_SPRING}
              className="flex justify-end"
            >
              <TypingIndicator />
            </motion.div>
          )}

          {messages.length === 0 && !isProcessing && (
            <p className="py-8 text-center text-xs text-zinc-600">
              Awaiting first utterance from active pipeline…
            </p>
          )}

          <div ref={messagesEndRef} aria-hidden className="h-px shrink-0" />
        </div>

        <AnimatePresence>
          {showLivePill && (
            <LiveUpdatePill onClick={() => scrollToBottom("smooth")} />
          )}
        </AnimatePresence>
      </div>
    </PremiumPanel>
  );
}
