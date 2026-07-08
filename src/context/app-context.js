"use client";

import { createContext, useContext, useMemo, useState } from "react";

const AppContext = createContext(null);

const ROUTE_TITLES = {
  "/": "Dashboard Overview",
  "/live-agents": "Live Agents",
  "/leads": "Leads & Transcripts",
  "/campaigns": "Campaign Settings",
  "/api-logs": "API Logs",
};

export function AppProvider({ children }) {
  const [connectionStatus, setConnectionStatus] = useState("listening");
  const [environment] = useState(
    process.env.NEXT_PUBLIC_APP_ENV === "production"
      ? "live"
      : "development"
  );
  const [notifications] = useState(3);

  const value = useMemo(
    () => ({
      connectionStatus,
      setConnectionStatus,
      environment,
      notifications,
      getPageTitle: (pathname) =>
        ROUTE_TITLES[pathname] ?? "VoiceIQ",
    }),
    [connectionStatus, environment, notifications]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within AppProvider");
  }
  return context;
}
