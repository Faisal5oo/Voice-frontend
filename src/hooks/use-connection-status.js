"use client";

import { useApp } from "@/context/app-context";

const STATUS_CONFIG = {
  offline: {
    label: "Offline",
    dotClass: "bg-zinc-600",
    badgeClass: "border-[#27272a] bg-[#18181b] text-zinc-500",
    pulse: false,
  },
  online: {
    label: "Worker Online",
    dotClass: "bg-emerald-500",
    badgeClass: "border-emerald-900/50 bg-emerald-950/30 text-emerald-400",
    pulse: true,
  },
  listening: {
    label: "Listening",
    dotClass: "bg-emerald-400",
    badgeClass: "border-emerald-900/60 bg-emerald-950/40 text-emerald-400",
    pulse: true,
  },
};

export function useConnectionStatus() {
  const { connectionStatus, setConnectionStatus } = useApp();
  const config = STATUS_CONFIG[connectionStatus] ?? STATUS_CONFIG.offline;

  return {
    status: connectionStatus,
    setStatus: setConnectionStatus,
    label: config.label,
    dotClass: config.dotClass,
    badgeClass: config.badgeClass,
    isPulse: config.pulse,
    isConnected: connectionStatus !== "offline",
  };
}
