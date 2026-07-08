import { ChevronRight, Search } from "lucide-react";
import { MetricsGrid } from "@/components/dashboard/MetricsGrid";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";

export default function DashboardPage() {
  return (
    <div className="relative space-y-6">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-24 top-0 h-[420px] w-[420px] rounded-full bg-[#4f46e5] opacity-[0.07] blur-3xl" />
        <div className="absolute -right-16 top-32 h-[360px] w-[360px] rounded-full bg-indigo-600 opacity-[0.05] blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-[280px] w-[280px] rounded-full bg-violet-700 opacity-[0.06] blur-3xl" />
      </div>

      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-zinc-500"
        >
          <span className="font-medium text-zinc-400">VoiceIQ</span>
          <ChevronRight className="h-3 w-3 text-zinc-600" strokeWidth={2} />
          <span className="font-medium text-white">Dashboard Overview</span>
        </nav>

        <button
          type="button"
          className="group flex h-8 w-full items-center gap-2.5 rounded-md border border-zinc-800/60 bg-zinc-900/30 px-3 text-left backdrop-blur-sm transition-colors hover:border-zinc-700/70 hover:bg-zinc-900/50 sm:w-64"
        >
          <Search
            className="h-3.5 w-3.5 shrink-0 text-zinc-500 transition-colors group-hover:text-zinc-400"
            strokeWidth={1.75}
          />
          <span className="flex-1 text-xs text-zinc-500 transition-colors group-hover:text-zinc-400">
            Search leads, calls, agents…
          </span>
          <kbd className="hidden items-center gap-0.5 rounded border border-zinc-800/80 bg-zinc-900/60 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 sm:inline-flex">
            <span>⌘</span>
            <span>K</span>
          </kbd>
        </button>
      </header>

      <MetricsGrid />
      <ActivityFeed />
    </div>
  );
}
