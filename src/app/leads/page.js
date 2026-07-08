import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const LEADS = [
  {
    id: "LD-1042",
    name: "Sarah Mitchell",
    phone: "+1 (555) 234-8901",
    score: "Hot",
    transcript: "Interested in 3BR near downtown, budget $850K...",
    date: "Today, 9:42 AM",
  },
  {
    id: "LD-1041",
    name: "James Chen",
    phone: "+1 (555) 876-5432",
    score: "Warm",
    transcript: "Looking for investment property, prefers multi-family...",
    date: "Today, 9:18 AM",
  },
  {
    id: "LD-1040",
    name: "Maria Lopez",
    phone: "+1 (555) 112-3344",
    score: "Cold",
    transcript: "General inquiry, not ready to buy for 6+ months...",
    date: "Yesterday",
  },
];

export default function LeadsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <Card>
        <CardHeader>
          <CardTitle>Leads & Transcripts</CardTitle>
          <CardDescription>
            Captured leads with AI-generated conversation summaries
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {LEADS.map((lead) => (
              <div
                key={lead.id}
                className="rounded-md border border-[#27272a] bg-[#09090b] p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-medium text-white">{lead.name}</p>
                    <p className="text-xs text-zinc-500">
                      {lead.id} · {lead.phone}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge
                      variant={
                        lead.score === "Hot"
                          ? "success"
                          : lead.score === "Warm"
                            ? "warning"
                            : "muted"
                      }
                    >
                      {lead.score}
                    </Badge>
                    <span className="text-xs text-zinc-500">{lead.date}</span>
                  </div>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  {lead.transcript}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
