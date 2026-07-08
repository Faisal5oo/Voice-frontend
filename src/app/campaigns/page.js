import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const CAMPAIGNS = [
  {
    name: "Downtown Listings",
    phone: "+1 (800) 555-0100",
    status: "active",
    leads: 128,
  },
  {
    name: "Suburban Open Houses",
    phone: "+1 (800) 555-0101",
    status: "active",
    leads: 64,
  },
  {
    name: "Investor Outreach",
    phone: "+1 (800) 555-0102",
    status: "paused",
    leads: 23,
  },
];

export default function CampaignsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-medium text-white">Campaigns</h2>
          <p className="text-xs text-zinc-500">
            Manage inbound numbers and routing rules
          </p>
        </div>
        <Button size="sm">New Campaign</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {CAMPAIGNS.map((campaign) => (
          <Card key={campaign.name}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <CardTitle>{campaign.name}</CardTitle>
                <Badge
                  variant={campaign.status === "active" ? "success" : "muted"}
                >
                  {campaign.status}
                </Badge>
              </div>
              <CardDescription>{campaign.phone}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-zinc-500">
                <span className="text-white">{campaign.leads}</span> leads
                captured
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
