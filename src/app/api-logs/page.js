import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const LOGS = [
  {
    id: "req_8f2a1",
    method: "POST",
    endpoint: "/api/v1/telephony/webhook",
    status: 200,
    latency: "142ms",
    time: "10:14:02",
  },
  {
    id: "req_8f2a0",
    method: "GET",
    endpoint: "/api/v1/leads?limit=20",
    status: 200,
    latency: "38ms",
    time: "10:13:58",
  },
  {
    id: "req_8f29f",
    method: "POST",
    endpoint: "/api/v1/agents/session",
    status: 201,
    latency: "891ms",
    time: "10:13:41",
  },
  {
    id: "req_8f29e",
    method: "POST",
    endpoint: "/api/v1/telephony/webhook",
    status: 500,
    latency: "2.1s",
    time: "10:12:17",
  },
];

export default function ApiLogsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <Card>
        <CardHeader>
          <CardTitle>API Logs</CardTitle>
          <CardDescription>
            Recent API requests across the VoiceIQ pipeline
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#27272a] text-zinc-500">
                  <th className="pb-2 pr-4 font-medium">Request ID</th>
                  <th className="pb-2 pr-4 font-medium">Method</th>
                  <th className="pb-2 pr-4 font-medium">Endpoint</th>
                  <th className="pb-2 pr-4 font-medium">Status</th>
                  <th className="pb-2 pr-4 font-medium">Latency</th>
                  <th className="pb-2 font-medium">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#27272a]">
                {LOGS.map((log) => (
                  <tr key={log.id} className="text-zinc-400">
                    <td className="py-2.5 pr-4 font-mono text-zinc-300">
                      {log.id}
                    </td>
                    <td className="py-2.5 pr-4">
                      <Badge variant="outline" className="font-mono">
                        {log.method}
                      </Badge>
                    </td>
                    <td className="py-2.5 pr-4 font-mono">{log.endpoint}</td>
                    <td className="py-2.5 pr-4">
                      <Badge
                        variant={log.status < 400 ? "success" : "destructive"}
                      >
                        {log.status}
                      </Badge>
                    </td>
                    <td className="py-2.5 pr-4">{log.latency}</td>
                    <td className="py-2.5">{log.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
