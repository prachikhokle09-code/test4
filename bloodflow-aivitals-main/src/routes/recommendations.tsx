import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { recommendations } from "@/lib/data";
import { motion } from "framer-motion";
import {
  Sparkles, Zap, ArrowRight, Send, Truck, Bell, Shield, Brain, Search,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { PriorityPill } from "./dashboard";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { useState } from "react";

export const Route = createFileRoute("/recommendations")({
  head: () => ({ meta: [{ title: "Recommendation Center — BloodIQ" }] }),
  component: RecommendationsPage,
});

const categoryIcon = {
  Collection: Send,
  Transfer: Truck,
  Notification: Bell,
  Prevention: Shield,
  Prediction: Brain,
} as const;

function RecommendationsPage() {
  const [q, setQ] = useState("");
  const list = recommendations.filter(r => (r.title + r.reason).toLowerCase().includes(q.toLowerCase()));

  return (
    <AppShell title="Recommendation Center" subtitle="Prescriptive AI actions with expected impact">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl border border-border p-8 bg-card shadow-card">
        <div className="absolute inset-0 gradient-hero opacity-60 pointer-events-none" />
        <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 backdrop-blur px-3 py-1 text-xs font-medium">
              <Sparkles className="h-3.5 w-3.5 text-primary" /> BloodIQ Copilot
            </span>
            <h2 className="mt-3 text-2xl md:text-3xl font-bold tracking-tight max-w-2xl">
              Every recommendation is a life saved, a rupee earned, a shortage averted.
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">Ranked by priority, confidence & projected impact — take action in one click.</p>
          </div>
          <div className="grid grid-cols-3 gap-3 shrink-0">
            {[["Actions today", "24"], ["Auto-executed", "11"], ["Impact", "+312 units"]].map(([k, v]) => (
              <div key={k} className="rounded-2xl bg-background/60 backdrop-blur border border-border p-3 min-w-[110px] text-center">
                <p className="text-xl font-bold text-gradient">{v}</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider mt-1">{k}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="relative max-w-xl">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input value={q} onChange={e => setQ(e.target.value)} placeholder="Ask BloodIQ… e.g. 'why is O- critical?'" className="pl-9 h-11" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {list.map((r, i) => {
          const Icon = categoryIcon[r.category as keyof typeof categoryIcon] ?? Zap;
          return (
            <motion.div key={r.id}
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-card hover:shadow-elegant transition-all">
              <div className="absolute -top-8 -right-8 h-32 w-32 rounded-full bg-primary/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative flex items-start gap-4">
                <div className={cn(
                  "h-12 w-12 rounded-2xl grid place-items-center shrink-0",
                  r.priority === "Critical" ? "gradient-brand text-white shadow-glow" :
                  r.priority === "High" ? "bg-warning/15 text-warning-foreground dark:text-warning" :
                  "bg-info/15 text-info"
                )}>
                  <Icon className="h-6 w-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <PriorityPill priority={r.priority} />
                    <span className="text-xs text-muted-foreground">{r.category}</span>
                  </div>
                  <h3 className="mt-1.5 font-semibold">{r.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{r.reason}</p>

                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Confidence</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Progress value={r.confidence} className="h-1.5 flex-1" />
                        <span className="text-xs font-semibold tabular-nums">{r.confidence}%</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Expected Impact</p>
                      <p className="text-xs font-medium text-success mt-1">{r.impact}</p>
                    </div>
                  </div>

                  <Button
                    onClick={() => toast.success(`${r.action}: ${r.title}`)}
                    className="mt-5 w-full gradient-brand text-white group/btn"
                  >
                    {r.action}
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
                  </Button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </AppShell>
  );
}
