import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { motion } from "framer-motion";
import { forecast7, predictionAccuracy, monthlyTrend } from "@/lib/data";
import {
  ResponsiveContainer, LineChart, Line, AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from "recharts";
import { Sparkles, Brain, CloudRain, Bug, PartyPopper, Target, Gauge } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export const Route = createFileRoute("/prediction")({
  head: () => ({ meta: [{ title: "AI Prediction — BloodIQ" }] }),
  component: PredictionPage,
});

const signalCards = [
  { icon: Bug, title: "Disease Trend", value: "+42%", label: "Dengue platelet demand", tone: "text-primary bg-primary/10" },
  { icon: PartyPopper, title: "Festival Trend", value: "+18%", label: "Diwali blood drives", tone: "text-warning bg-warning/10" },
  { icon: CloudRain, title: "Weather Impact", value: "Moderate", label: "Monsoon accident surge", tone: "text-info bg-info/10" },
  { icon: Target, title: "Model Confidence", value: "94%", label: "Ensemble XGBoost + LSTM", tone: "text-success bg-success/10" },
];

function PredictionPage() {
  return (
    <AppShell title="AI Prediction" subtitle="Forecasts powered by an ensemble of ML models">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {signalCards.map((c, i) => (
          <motion.div key={c.title}
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="rounded-2xl border border-border bg-card p-5 shadow-card">
            <div className={`h-10 w-10 rounded-xl grid place-items-center ${c.tone}`}>
              <c.icon className="h-5 w-5" />
            </div>
            <p className="mt-3 text-xs text-muted-foreground uppercase tracking-wider">{c.title}</p>
            <p className="text-2xl font-bold mt-1">{c.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{c.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="lg:col-span-2 rounded-2xl border border-border bg-card p-6 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold flex items-center gap-2"><Sparkles className="h-4 w-4 text-primary" /> Demand Forecast</h3>
              <p className="text-xs text-muted-foreground">7-day prediction with shortage envelope</p>
            </div>
            <Badge className="gradient-brand text-white border-0">Live model v3.2</Badge>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={forecast7} margin={{ left: -20 }}>
              <defs>
                <linearGradient id="s" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.6}/>
                  <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
              <YAxis tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", background: "var(--card)" }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Area type="monotone" dataKey="shortage" name="Predicted Shortage" stroke="var(--color-primary)" fill="url(#s)" strokeWidth={2.5} />
              <Line type="monotone" dataKey="demand" name="Demand" stroke="var(--color-info)" strokeWidth={2.5} dot={false} />
              <Line type="monotone" dataKey="inventory" name="Inventory" stroke="var(--color-success)" strokeWidth={2.5} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
          className="rounded-2xl border border-border bg-card p-6 shadow-card">
          <h3 className="font-semibold flex items-center gap-2"><Gauge className="h-4 w-4 text-success" /> Model Accuracy</h3>
          <p className="text-xs text-muted-foreground">Rolling 7-day validation</p>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={predictionAccuracy} margin={{ left: -20 }}>
              <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
              <YAxis domain={[85, 100]} tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", background: "var(--card)" }} />
              <Line type="monotone" dataKey="accuracy" stroke="var(--color-success)" strokeWidth={3} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-3">
            {[["Precision", 96], ["Recall", 93], ["F1 Score", 94]].map(([k, v]) => (
              <div key={String(k)}>
                <div className="flex justify-between text-xs mb-1"><span className="text-muted-foreground">{k}</span><span className="font-semibold">{v}%</span></div>
                <Progress value={v as number} className="h-1.5" />
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
        className="rounded-2xl border border-border bg-card p-6 shadow-card">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold flex items-center gap-2"><Brain className="h-4 w-4 text-primary" /> Monthly Forecast Overview</h3>
            <p className="text-xs text-muted-foreground">Donations vs demand vs expired</p>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={monthlyTrend} margin={{ left: -20 }}>
            <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
            <YAxis tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
            <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", background: "var(--card)" }} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Bar dataKey="donations" fill="var(--color-info)" radius={[6, 6, 0, 0]} />
            <Bar dataKey="demand" fill="var(--color-primary)" radius={[6, 6, 0, 0]} />
            <Bar dataKey="expired" fill="var(--color-warning)" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>
    </AppShell>
  );
}
