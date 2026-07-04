import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { inventory, bloodGroupColors } from "@/lib/data";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, Download, Droplet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/inventory")({
  head: () => ({ meta: [{ title: "Inventory — BloodIQ" }] }),
  component: InventoryPage,
});

const statusStyle: Record<string, string> = {
  Healthy: "bg-success/15 text-success dark:text-success",
  Low: "bg-warning/20 text-warning-foreground dark:text-warning",
  Critical: "bg-destructive/15 text-destructive",
  Surplus: "bg-info/15 text-info",
};

function InventoryPage() {
  const [q, setQ] = useState("");
  const rows = useMemo(() => inventory.filter(i => i.group.toLowerCase().includes(q.toLowerCase())), [q]);

  return (
    <AppShell title="Blood Inventory" subtitle="Real-time stock across all blood groups">
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input value={q} onChange={e => setQ(e.target.value)} placeholder="Search by blood group…" className="pl-9 h-10" />
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm"><Filter className="h-4 w-4 mr-2" />Filter</Button>
          <Button variant="outline" size="sm"><Download className="h-4 w-4 mr-2" />Export</Button>
          <Button size="sm" className="gradient-brand text-white">Add Stock</Button>
        </div>
      </div>

      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-border bg-card shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 text-muted-foreground text-xs uppercase tracking-wider">
              <tr>
                <th className="text-left px-6 py-3 font-medium">Blood Group</th>
                <th className="text-left px-6 py-3 font-medium">Available</th>
                <th className="text-left px-6 py-3 font-medium">Reserved</th>
                <th className="text-left px-6 py-3 font-medium">Critical Level</th>
                <th className="text-left px-6 py-3 font-medium">Near Expiry</th>
                <th className="text-left px-6 py-3 font-medium">Capacity</th>
                <th className="text-left px-6 py-3 font-medium">Status</th>
                <th className="text-left px-6 py-3 font-medium">Updated</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => {
                const pct = Math.min(100, (r.available / (r.critical * 4)) * 100);
                return (
                  <motion.tr key={r.group}
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}
                    className="border-t border-border hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-xl grid place-items-center text-white text-xs font-bold" style={{ background: bloodGroupColors[r.group] }}>
                          <Droplet className="h-4 w-4" fill="currentColor" />
                        </div>
                        <span className="font-semibold">{r.group}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 tabular-nums font-medium">{r.available}</td>
                    <td className="px-6 py-4 tabular-nums text-muted-foreground">{r.reserved}</td>
                    <td className="px-6 py-4 tabular-nums text-muted-foreground">{r.critical}</td>
                    <td className="px-6 py-4">
                      <Badge variant="outline" className={cn(r.nearExpiry > 15 && "border-warning text-warning")}>{r.nearExpiry} units</Badge>
                    </td>
                    <td className="px-6 py-4 w-56">
                      <Progress value={pct} className="h-2" />
                      <span className="text-[10px] text-muted-foreground tabular-nums">{Math.round(pct)}%</span>
                    </td>
                    <td className="px-6 py-4"><span className={cn("inline-flex px-2.5 py-1 rounded-full text-xs font-medium", statusStyle[r.status])}>{r.status}</span></td>
                    <td className="px-6 py-4 text-xs text-muted-foreground">{r.lastUpdated}</td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>
    </AppShell>
  );
}
