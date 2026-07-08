"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { LEADS, getLeadById } from "@/components/leads/leads-data";
import { LeadNavigation } from "@/components/leads/LeadNavigation";
import { LeadDossier } from "@/components/leads/LeadDossier";

export function LeadsWorkspace() {
  const [selectedLeadId, setSelectedLeadId] = useState(LEADS[0].id);
  const selectedLead = getLeadById(selectedLeadId);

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
      </div>

      <header className="flex shrink-0 items-center justify-between">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-zinc-500"
        >
          <span className="font-medium text-zinc-400">VoiceIQ</span>
          <ChevronRight className="h-3 w-3 text-zinc-600" strokeWidth={2} />
          <span className="font-medium text-white">Leads & Transcripts</span>
        </nav>
        <p className="hidden text-[11px] text-zinc-500 sm:block">
          {LEADS.length} profiles · Master-detail CRM
        </p>
      </header>

      <div className="grid gap-4 lg:grid-cols-[38%_62%]">
        <LeadNavigation
          leads={LEADS}
          selectedId={selectedLeadId}
          onSelect={setSelectedLeadId}
        />

        <AnimatePresence mode="wait">
          <LeadDossier key={selectedLead.id} lead={selectedLead} />
        </AnimatePresence>
      </div>
    </div>
  );
}
