import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { expiryUnits, bloodGroupColors } from "@/lib/data";
import { motion } from "framer-motion";
import { Clock, TrendingDown, IndianRupee, ShieldCheck, Droplet } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { PriorityPill } from "./dashboard";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/expiry")({
  head: () => ({ meta: [{ title: "Expiry Optimizer — BloodIQ" }] }),
  component: ExpiryPage,
});

const buckets = [
  { label: "24 Hours", value: 9, tone: "bg-destructive/10 text-destructive border-destructive/20" },
  { label: "3 Days", value: 21, tone: "bg-warning/15 text-warning-foreground dark:text-warning border-warning/20" },
  { label: "7 Days", value: 34, tone: "bg-info/10 text-info border-info/20" },
  { label: "14 Days", value: 58, tone: "bg-success/10 text-success dark:text-success border-success/20" },
];

const recStyle: Record<string, string> = {
  "Use First": "bg-primary/15 text-primary",
  Transfer: "bg-info/15 text-info",
  Monitor: "bg-muted text-muted-foreground",
};

function ExpiryPage() {
  const reduction = 78;
  return (
    <AppShell title="Expiry Optimizer" subtitle="AI-guided decisions to minimize wastage">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {buckets.map((b, i) => (
          <motion.div key={b.label}
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className={cn("rounded-2xl border p-5 shadow-card", b.tone)}>
            <div className="flex items-center justify-between">
              <Clock className="h-5 w-5" />
              <span className="text-xs font-medium uppercase tracking-wider opacity-80">Expiring</span>
            </div>
            <p className="mt-4 text-3xl font-bold tabular-nums">{b.value}</p>
            <p className="text-xs mt-1 opacity-80">{b.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="lg:col-span-2 rounded-2xl border border-border bg-card p-6 shadow-card">
          <h3 className="font-semibold mb-4">Units at Risk</h3>
          <div className="space-y-2">
            {expiryUnits.map((u, i) => (
              <motion.div key={u.id}
                initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.04 }}
                className="grid grid-cols-12 items-center gap-3 rounded-xl border border-border p-3 hover:border-primary/40 hover:shadow-card transition-all">
                <div className="col-span-2 flex items-center gap-2">
                  <div className="h-8 w-8 rounded-lg grid place-items-center text-white" style={{ background: bloodGroupColors[u.group] }}>
                    <Droplet className="h-3.5 w-3.5" fill="currentColor" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold">{u.group}</p>
                    <p className="text-[10px] text-muted-foreground">{u.id}</p>
                  </div>
                </div>
                <div className="col-span-2 text-center">
                  <p className="text-sm font-semibold">{u.units}</p>
                  <p className="text-[10px] text-muted-foreground">units</p>
                </div>
                <div className="col-span-2 text-center">
                  <p className="text-sm font-semibold text-destructive">{u.expiresIn}</p>
                  <p className="text-[10px] text-muted-foreground">until expiry</p>
                </div>
                <div className="col-span-2 text-center">
                  <span className={cn("inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide", recStyle[u.recommendation])}>{u.recommendation}</span>
                </div>
                <div className="col-span-2 text-center"><PriorityPill priority={u.priority} /></div>
                <div className="col-span-2 flex justify-end">
                  <Button size="sm" variant="outline">Act</Button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="rounded-2xl border border-border bg-card p-6 shadow-card">
          <h3 className="font-semibold flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-success" /> Savings Meter</h3>
          <p className="text-xs text-muted-foreground">Projected wastage reduction this month</p>

          <div className="relative mt-6 mx-auto w-40 h-40">
            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
              <circle cx="50" cy="50" r="42" fill="none" stroke="var(--muted)" strokeWidth="10" />
              <motion.circle
                cx="50" cy="50" r="42" fill="none" stroke="var(--color-success)" strokeWidth="10" strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 42}
                initial={{ strokeDashoffset: 2 * Math.PI * 42 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 42 * (1 - reduction / 100) }}
                transition={{ duration: 1.4, ease: "easeOut" }}
              />
            </svg>
            <div className="absolute inset-0 grid place-items-center">
              <div className="text-center">
                <p className="text-3xl font-bold tabular-nums">{reduction}%</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-wide">Reduction</p>
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-border p-3">
              <p className="text-xs text-muted-foreground flex items-center gap-1"><TrendingDown className="h-3 w-3" />Wasted units</p>
              <p className="text-lg font-bold">14 <span className="text-xs text-muted-foreground font-normal">/mo</span></p>
            </div>
            <div className="rounded-xl border border-border p-3">
              <p className="text-xs text-muted-foreground flex items-center gap-1"><IndianRupee className="h-3 w-3" />Saved</p>
              <p className="text-lg font-bold">₹4.8L</p>
            </div>
          </div>
          <Progress value={reduction} className="mt-4 h-2" />
        </motion.div>
      </div>
    </AppShell>
  );
}
