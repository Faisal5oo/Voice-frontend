"use client";

import { AppProvider } from "@/context/app-context";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";

export function Providers({ children }) {
  return (
    <AppProvider>
      <DashboardShell>{children}</DashboardShell>
    </AppProvider>
  );
}
