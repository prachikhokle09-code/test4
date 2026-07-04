import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { StatCard } from "@/components/stat-card";
import {
  Droplets, AlertTriangle, Clock, Users, Bell, Activity, TrendingUp, Sparkles, ArrowRight, Zap,
} from "lucide-react";
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell, Legend,
} from "recharts";
import { bloodGroupColors, forecast7, inventory, recommendations, totalUnits, heatmapZones } from "@/lib/data";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — BloodIQ" }, { name: "description", content: "Real-time blood intelligence overview." }] }),
  component: Dashboard,
});

function Dashboard() {
  const pieData = inventory.map(i => ({ name: i.group, value: i.available, color: bloodGroupColors[i.group] }));

  return (
    <AppShell title="Command Center" subtitle="Live intelligence across your blood supply chain">
      {/* Stat grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <StatCard index={0} label="Total Units" value={totalUnits.toLocaleString()} delta="+4.2% vs last week" icon={Droplets} tone="primary" />
        <StatCard index={1} label="Predicted Shortages" value={3} delta="Next 7 days" trend="down" icon={AlertTriangle} tone="destructive" />
        <StatCard index={2} label="Expiring Soon" value={80} delta="Within 7 days" trend="flat" icon={Clock} tone="warning" />
        <StatCard index={3} label="Available Donors" value="1,284" delta="+62 this week" icon={Users} tone="info" />
        <StatCard index={4} label="Emergency Alerts" value={2} delta="Requires action" trend="down" icon={Bell} tone="destructive" />
        <StatCard index={5} label="AI Health Score" value="94" delta="Excellent" icon={Activity} tone="success" />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
          className="rounded-2xl border border-border bg-card p-6 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold">Inventory by Blood Group</h3>
              <p className="text-xs text-muted-foreground">Live distribution across storage</p>
            </div>
            <Badge variant="secondary" className="rounded-full">{totalUnits} units</Badge>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={pieData} dataKey="value" innerRadius={65} outerRadius={95} paddingAngle={2} strokeWidth={0}>
                {pieData.map((d) => <Cell key={d.name} fill={d.color} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", background: "var(--card)" }} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="lg:col-span-2 rounded-2xl border border-border bg-card p-6 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold flex items-center gap-2"><Sparkles className="h-4 w-4 text-primary" /> AI Forecast — Next 7 Days</h3>
              <p className="text-xs text-muted-foreground">Inventory vs predicted demand · shortage alerts highlighted</p>
            </div>
            <Badge className="gradient-brand text-white border-0">98.4% accuracy</Badge>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={forecast7} margin={{ left: -20 }}>
              <defs>
                <linearGradient id="inv" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-info)" stopOpacity={0.4}/>
                  <stop offset="100%" stopColor="var(--color-info)" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="dem" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.4}/>
                  <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
              <YAxis tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", background: "var(--card)" }} />
              <Area type="monotone" dataKey="inventory" stroke="var(--color-info)" fill="url(#inv)" strokeWidth={2.5} name="Inventory" />
              <Area type="monotone" dataKey="demand" stroke="var(--color-primary)" fill="url(#dem)" strokeWidth={2.5} name="Demand" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Heatmap + Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
          className="rounded-2xl border border-border bg-card p-6 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold">Shortage Risk Heatmap</h3>
              <p className="text-xs text-muted-foreground">Mumbai Metropolitan Region</p>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="inline-block h-2 w-6 rounded-full bg-gradient-to-r from-success via-warning to-destructive" />
              <span className="text-muted-foreground">Low → High</span>
            </div>
          </div>
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-muted/40 grid-bg">
            <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
              <path d="M20 15 Q40 5 60 20 T90 30 L88 70 Q70 90 45 88 T15 75 Z" fill="var(--muted)" stroke="var(--border)" strokeWidth="0.3" />
            </svg>
            {heatmapZones.map((z, i) => {
              const color = z.risk > 0.7 ? "oklch(0.58 0.22 22)" : z.risk > 0.5 ? "oklch(0.78 0.16 75)" : "oklch(0.68 0.16 155)";
              return (
                <div key={z.name} className="absolute -translate-x-1/2 -translate-y-1/2 group" style={{ left: `${z.x}%`, top: `${z.y}%` }}>
                  <motion.div
                    initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.4 + i * 0.05 }}
                    className="relative"
                  >
                    <span className="absolute inset-0 rounded-full animate-ping opacity-60" style={{ background: color }} />
                    <span className="relative block rounded-full ring-2 ring-background" style={{ background: color, width: 16 + z.risk * 22, height: 16 + z.risk * 22 }} />
                  </motion.div>
                  <span className="absolute left-1/2 -translate-x-1/2 -bottom-6 text-[10px] font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition bg-popover px-2 py-0.5 rounded shadow-card">
                    {z.name} · {Math.round(z.risk * 100)}%
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="lg:col-span-2 rounded-2xl border border-border bg-card p-6 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold flex items-center gap-2"><Zap className="h-4 w-4 text-primary" /> AI Recommendations</h3>
              <p className="text-xs text-muted-foreground">Prioritized actions for the next 24 hours</p>
            </div>
            <Button variant="ghost" size="sm" className="text-primary" asChild>
              <a href="/recommendations">View all <ArrowRight className="h-3.5 w-3.5 ml-1" /></a>
            </Button>
          </div>
          <div className="space-y-3">
            {recommendations.slice(0, 4).map((r, i) => (
              <motion.div key={r.id}
                initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35 + i * 0.05 }}
                className="group rounded-xl border border-border p-4 hover:border-primary/40 hover:shadow-card transition-all">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <PriorityPill priority={r.priority} />
                      <span className="text-xs text-muted-foreground">{r.category}</span>
                    </div>
                    <p className="mt-1.5 font-medium text-sm">{r.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">{r.reason}</p>
                    <div className="mt-3 flex items-center gap-4 text-xs">
                      <div className="flex items-center gap-1.5">
                        <span className="text-muted-foreground">Confidence</span>
                        <div className="w-20"><Progress value={r.confidence} className="h-1.5" /></div>
                        <span className="font-semibold tabular-nums">{r.confidence}%</span>
                      </div>
                      <span className="hidden sm:inline text-muted-foreground">·</span>
                      <span className="text-success font-medium hidden sm:inline">{r.impact}</span>
                    </div>
                  </div>
                  <Button size="sm" className="gradient-brand text-white shrink-0">{r.action}</Button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </AppShell>
  );
}

export function PriorityPill({ priority }: { priority: string }) {
  const map: Record<string, string> = {
    Critical: "bg-destructive/15 text-destructive",
    High: "bg-warning/20 text-warning-foreground dark:text-warning",
    Medium: "bg-info/15 text-info",
    Low: "bg-muted text-muted-foreground",
  };
  return <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide", map[priority])}>{priority}</span>;
}
