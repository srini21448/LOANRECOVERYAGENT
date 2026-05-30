import { BellRing, CheckCircle2, Clock, FileCheck2, RotateCcw, ShieldAlert } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusPill } from "@/components/StatusPill";

const rows = [
  { name: "Pre-due EMI reminder", status: "Scheduled", description: "SMS + WhatsApp + Email", icon: Clock },
  { name: "Missed payment follow-up", status: "Running", description: "AI message + payment link", icon: RotateCcw },
  { name: "Escalation threshold", status: "Assigned", description: "Manager approval queue", icon: ShieldAlert },
  { name: "Daily analytics report", status: "Sent", description: "Admin summary", icon: FileCheck2 }
];

export function OperationsPage({ title }: { title: string }) {
  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>{title}</CardTitle>
          <Button><BellRing className="h-4 w-4" />Create automation</Button>
        </CardHeader>
        <CardContent className="grid gap-4">
          {rows.map(({ name, status, description, icon: Icon }) => (
            <div key={name} className="flex flex-col gap-4 rounded-xl border border-border p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-mint/10 text-mint">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-bold text-navy">{name}</p>
                  <p className="text-sm text-secondary">{description}</p>
                </div>
              </div>
              <StatusPill value={status} />
            </div>
          ))}
        </CardContent>
      </Card>
      <Card>
        <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-6 w-6 text-mint" />
            <div>
              <p className="font-bold text-navy">Realtime-ready operations</p>
              <p className="text-sm text-secondary">Supabase Realtime channels can stream payment, reminder, and escalation status updates into this view.</p>
            </div>
          </div>
          <Button variant="secondary">Open audit trail</Button>
        </CardContent>
      </Card>
    </div>
  );
}
