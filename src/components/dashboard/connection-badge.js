"use client";

import { useConnectionStatus } from "@/hooks/use-connection-status";
import { cn } from "@/lib/utils";

export function ConnectionBadge({ className }) {
  const { label, dotClass, badgeClass, isPulse } = useConnectionStatus();

  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-md border px-2.5 py-1.5",
        badgeClass,
        className
      )}
    >
      <span className="relative flex h-2 w-2">
        {isPulse && (
          <span
            className={cn(
              "absolute inline-flex h-full w-full animate-ping rounded-full opacity-60",
              dotClass
            )}
          />
        )}
        <span
          className={cn(
            "relative inline-flex h-2 w-2 rounded-full",
            dotClass,
            isPulse && "glow-emerald-sm"
          )}
        />
      </span>
      <span className="text-xs font-medium tracking-tight">{label}</span>
    </div>
  );
}
