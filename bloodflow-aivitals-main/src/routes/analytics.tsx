import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { motion } from "framer-motion";
import { monthlyTrend, hospitals } from "@/lib/data";
import {
  ResponsiveContainer, LineChart, Line, AreaChart, Area, BarChart, Bar,
  PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from "recharts";
import { StatCard } from "@/components/stat-card";
import { Activity, TrendingUp, AlertTriangle, Building2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export const Route = createFileRoute("/analytics")({
  head: () => ({ meta: [{ title: "Analytics — BloodIQ" }] }),
  component: AnalyticsPage,
});

const wastePie = [
  { name: "Used", value: 82, color: "var(--color-success)" },
  { name: "Transferred", value: 12, color: "var(--color-info)" },
  { name: "Expired", value: 6, color: "var(--color-primary)" },
];

function AnalyticsPage() {
  return (
    <AppShell title="Executive Analytics" subtitle="KPIs across donations, demand, expiry & fulfillment">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard index={0} label="Donations (30d)" value="2,847" delta="+12.3%" icon={TrendingUp} tone="info" />
        <StatCard index={1} label="Demand Met" value="94.2%" delta="+1.8%" icon={Activity} tone="success" />
        <StatCard index={2} label="Shortage Events" value={5} delta="-3 vs prev" trend="down" icon={AlertTriangle} tone="warning" />
        <StatCard index={3} label="Partner Hospitals" value="42" delta="+3 new" icon={Building2} tone="primary" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="lg:col-span-2 rounded-2xl border border-border bg-card p-6 shadow-card">
          <h3 className="font-semibold mb-1">Donation vs Demand Trend</h3>
          <p className="text-xs text-muted-foreground mb-4">Rolling 12-month view</p>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={monthlyTrend} margin={{ left: -20 }}>
              <defs>
                <linearGradient id="a1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-info)" stopOpacity={0.4}/>
                  <stop offset="100%" stopColor="var(--color-info)" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="a2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.4}/>
                  <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
              <YAxis tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", background: "var(--card)" }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Area type="monotone" dataKey="donations" stroke="var(--color-info)" fill="url(#a1)" strokeWidth={2.5} />
              <Area type="monotone" dataKey="demand" stroke="var(--color-primary)" fill="url(#a2)" strokeWidth={2.5} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
          className="rounded-2xl border border-border bg-card p-6 shadow-card">
          <h3 className="font-semibold mb-1">Utilization</h3>
          <p className="text-xs text-muted-foreground mb-4">Unit outcomes this quarter</p>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={wastePie} dataKey="value" innerRadius={55} outerRadius={85} paddingAngle={3} strokeWidth={0}>
                {wastePie.map(d => <Cell key={d.name} fill={d.color} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", background: "var(--card)" }} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="rounded-2xl border border-border bg-card p-6 shadow-card">
          <h3 className="font-semibold mb-1">Expiry Trend</h3>
          <p className="text-xs text-muted-foreground mb-4">Units expired per month</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthlyTrend} margin={{ left: -20 }}>
              <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
              <YAxis tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", background: "var(--card)" }} />
              <Bar dataKey="expired" fill="var(--color-warning)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
          className="rounded-2xl border border-border bg-card p-6 shadow-card">
          <h3 className="font-semibold mb-1">Hospital Performance</h3>
          <p className="text-xs text-muted-foreground mb-4">Fulfillment vs requests</p>
          <div className="space-y-4">
            {hospitals.map(h => (
              <div key={h.name}>
                <div className="flex justify-between items-center text-sm">
                  <span className="font-medium">{h.name}</span>
                  <span className="tabular-nums text-muted-foreground text-xs">{h.fulfilled}/{h.requests} · <span className="text-success font-semibold">{h.performance}%</span></span>
                </div>
                <Progress value={h.performance} className="h-2 mt-1" />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </AppShell>
  );
}
