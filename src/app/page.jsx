import { ChevronRight, Search } from "lucide-react";
import { MetricsGrid } from "@/components/dashboard/MetricsGrid";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";

export default function DashboardPage() {
  return (
    <div className="relative flex flex-col gap-6">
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
          className="group flex h-8 w-full items-center gap-2.5 rounded-lg border border-zinc-800/50 bg-zinc-950/40 px-3 text-left backdrop-blur-md transition-all hover:border-indigo-500/30 hover:shadow-[0_0_20px_rgba(79,70,229,0.06)] sm:w-64"
        >
          <Search
            className="h-3.5 w-3.5 shrink-0 text-zinc-500 transition-colors group-hover:text-indigo-400/80"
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
