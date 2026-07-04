import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string | number;
  delta?: string;
  trend?: "up" | "down" | "flat";
  icon: LucideIcon;
  tone?: "primary" | "success" | "warning" | "info" | "destructive";
  index?: number;
}

const toneStyle: Record<NonNullable<StatCardProps["tone"]>, string> = {
  primary: "bg-primary/10 text-primary",
  success: "bg-success/10 text-success dark:text-success",
  warning: "bg-warning/15 text-warning-foreground dark:text-warning",
  info: "bg-info/10 text-info",
  destructive: "bg-destructive/10 text-destructive",
};

export function StatCard({ label, value, delta, trend = "up", icon: Icon, tone = "primary", index = 0 }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.4 }}
      className="group relative overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-card hover:shadow-elegant hover:-translate-y-0.5 transition-all"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{label}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight tabular-nums">{value}</p>
        </div>
        <div className={cn("h-10 w-10 rounded-xl grid place-items-center", toneStyle[tone])}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
      {delta && (
        <p className={cn(
          "mt-3 text-xs font-medium inline-flex items-center gap-1",
          trend === "up" && "text-success",
          trend === "down" && "text-destructive",
          trend === "flat" && "text-muted-foreground",
        )}>
          {trend === "up" ? "▲" : trend === "down" ? "▼" : "■"} {delta}
        </p>
      )}
      <div className="absolute -bottom-6 -right-6 h-24 w-24 rounded-full bg-primary/5 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.div>
  );
}
