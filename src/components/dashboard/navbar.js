"use client";

import { usePathname } from "next/navigation";
import { Bell, Menu } from "lucide-react";
import { useApp } from "@/context/app-context";
import { Button } from "@/components/ui/button";

export function Navbar({ onMenuClick }) {
  const pathname = usePathname();
  const { getPageTitle, notifications } = useApp();
  const pageTitle = getPageTitle(pathname);
  const isDashboard = pathname === "/";
  const hasPageHeader =
    isDashboard || pathname === "/live-agents" || pathname === "/leads";

  return (
    <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-zinc-800/50 bg-[#09090b]/95 px-4 backdrop-blur-sm sm:px-6">
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 lg:hidden"
          onClick={onMenuClick}
        >
          <Menu className="h-4 w-4 text-zinc-400" strokeWidth={1.75} />
          <span className="sr-only">Open navigation</span>
        </Button>
        {!hasPageHeader && (
          <h1 className="text-sm font-semibold tracking-tight text-white">
            {pageTitle}
          </h1>
        )}
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="relative h-8 w-8">
          <Bell className="h-4 w-4 text-zinc-400" strokeWidth={1.75} />
          {notifications > 0 && (
            <span className="absolute right-1.5 top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-zinc-200 text-[9px] font-semibold text-[#09090b]">
              {notifications}
            </span>
          )}
          <span className="sr-only">Notifications</span>
        </Button>
      </div>
    </header>
  );
}
