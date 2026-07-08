"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Radio,
  Users,
  Settings2,
  ScrollText,
  Mic2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ConnectionBadge } from "@/components/dashboard/connection-badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const NAV_ITEMS = [
  {
    label: "Dashboard Overview",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    label: "Live Agents",
    href: "/live-agents",
    icon: Radio,
  },
  {
    label: "Leads & Transcripts",
    href: "/leads",
    icon: Users,
  },
  {
    label: "Campaign Settings",
    href: "/campaigns",
    icon: Settings2,
  },
  {
    label: "API Logs",
    href: "/api-logs",
    icon: ScrollText,
  },
];

export function Sidebar({ open = false, onClose }) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-30 flex w-60 flex-col border-r border-zinc-800/50 bg-[#09090b] transition-transform duration-200 lg:translate-x-0",
        open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}
    >
      <div className="flex h-14 items-center gap-2.5 border-b border-zinc-800/50 px-4">
        <div className="flex h-7 w-7 items-center justify-center rounded-md border border-zinc-800/50 bg-zinc-900/40">
          <Mic2 className="h-3.5 w-3.5 text-white" strokeWidth={2} />
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-semibold tracking-tight text-white">
            VoiceIQ
          </span>
          <span className="text-[10px] uppercase tracking-widest text-zinc-500">
            Real Estate AI
          </span>
        </div>
      </div>

      <nav className="flex-1 space-y-0.5 overflow-y-auto px-2 py-3">
        {NAV_ITEMS.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={cn(
                "group flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm transition-colors",
                isActive
                  ? "bg-zinc-900/60 text-white"
                  : "text-zinc-400 hover:bg-zinc-900/40 hover:text-white"
              )}
            >
              <Icon
                className={cn(
                  "h-4 w-4 shrink-0",
                  isActive
                    ? "text-white"
                    : "text-zinc-500 group-hover:text-zinc-300"
                )}
                strokeWidth={1.75}
              />
              <span className="truncate font-medium">{item.label}</span>
              {isActive && (
                <span className="ml-auto h-4 w-0.5 rounded-full bg-zinc-400" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-zinc-800/50 px-4 py-3">
        <ConnectionBadge className="w-full justify-center border-zinc-800/50 bg-zinc-900/30" />

        <div className="mt-3 flex items-center gap-3">
          <Avatar className="h-9 w-9 rounded-full border-0 ring-1 ring-zinc-800/80">
            <AvatarFallback className="rounded-full bg-zinc-800 text-[11px] font-medium tracking-tight text-zinc-200">
              AD
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-medium leading-tight text-white">
              Admin User
            </p>
            <p className="mt-0.5 truncate text-[11px] text-zinc-500">
              admin@voiceiq.io
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
