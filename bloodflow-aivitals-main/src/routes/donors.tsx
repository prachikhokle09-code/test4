import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { donors, bloodGroupColors } from "@/lib/data";
import { motion } from "framer-motion";
import { Phone, User, Bell, MapPin, Filter } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/donors")({
  head: () => ({ meta: [{ title: "Donor Matching — BloodIQ" }] }),
  component: DonorsPage,
});

function DonorsPage() {
  return (
    <AppShell title="Donor Matching" subtitle="Locate & mobilize eligible donors in real time">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Map */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="lg:col-span-3 rounded-2xl border border-border bg-card shadow-card overflow-hidden">
          <div className="flex items-center justify-between p-4 border-b">
            <div>
              <h3 className="font-semibold flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> Nearby Donors</h3>
              <p className="text-xs text-muted-foreground">Mumbai · 12 km radius</p>
            </div>
            <Badge variant="secondary" className="rounded-full">{donors.length} matches</Badge>
          </div>
          <div className="relative aspect-[16/10] bg-gradient-to-br from-info/5 via-muted/40 to-primary/5">
            {/* Fake map */}
            <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
              <defs>
                <pattern id="grid" width="8" height="8" patternUnits="userSpaceOnUse">
                  <path d="M 8 0 L 0 0 0 8" fill="none" stroke="var(--border)" strokeWidth="0.15" />
                </pattern>
              </defs>
              <rect width="100" height="100" fill="url(#grid)" />
              <path d="M0 55 Q30 40 50 50 T100 45" stroke="var(--color-info)" strokeWidth="0.6" fill="none" opacity="0.5" />
              <path d="M20 0 Q22 30 40 50 T60 100" stroke="var(--border)" strokeWidth="0.4" fill="none" />
              <path d="M0 30 L100 32" stroke="var(--border)" strokeWidth="0.3" />
              <path d="M0 75 L100 72" stroke="var(--border)" strokeWidth="0.3" />
            </svg>
            {/* Center pulse (hospital) */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <span className="absolute inset-0 rounded-full bg-primary/30 animate-ping h-8 w-8" />
              <div className="relative h-8 w-8 rounded-full gradient-brand grid place-items-center shadow-glow ring-4 ring-background">
                <span className="text-white text-[10px] font-bold">HQ</span>
              </div>
            </div>
            {/* Donor pins */}
            {donors.slice(0, 10).map((d, i) => {
              const left = 20 + ((d.lng - 72.87) * 300 + 40);
              const top = 20 + ((d.lat - 19.05) * 300 + 30);
              return (
                <motion.div key={d.id}
                  initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2 + i * 0.05 }}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${Math.max(5, Math.min(95, left))}%`, top: `${Math.max(5, Math.min(90, top))}%` }}
                >
                  <div className="relative group">
                    <div className="h-6 w-6 rounded-full ring-2 ring-background shadow-card grid place-items-center text-[9px] font-bold text-white"
                      style={{ background: bloodGroupColors[d.group] }}>
                      {d.group}
                    </div>
                    <div className="absolute left-1/2 -translate-x-1/2 -bottom-1 h-1 w-1 rounded-full bg-foreground" />
                    <div className="absolute left-1/2 -translate-x-1/2 -top-8 opacity-0 group-hover:opacity-100 transition bg-popover shadow-card rounded px-2 py-1 text-[10px] whitespace-nowrap">
                      {d.name}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex gap-2">
            <Input placeholder="Search donors…" className="h-10" />
            <Button variant="outline" size="icon"><Filter className="h-4 w-4" /></Button>
          </div>
          <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
            {donors.slice(0, 8).map((d, i) => (
              <motion.div key={d.id}
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className="rounded-2xl border border-border bg-card p-4 shadow-card hover:shadow-elegant transition-all">
                <div className="flex items-start gap-3">
                  <Avatar className="h-12 w-12 ring-2 ring-border">
                    <AvatarImage src={d.avatar} />
                    <AvatarFallback>{d.name.split(" ").map(n=>n[0]).join("").slice(0,2)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-semibold text-sm">{d.name}</p>
                      <span className="h-6 px-2 rounded-full text-[10px] font-bold text-white grid place-items-center" style={{ background: bloodGroupColors[d.group] }}>{d.group}</span>
                    </div>
                    <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground flex-wrap">
                      <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{d.distanceKm} km</span>
                      <span>Last: {d.lastDonation}</span>
                    </div>
                    <div className="mt-2 flex items-center gap-2 flex-wrap">
                      <Badge variant="outline" className={cn(d.eligible ? "border-success text-success" : "border-muted text-muted-foreground")}>
                        {d.eligible ? "Eligible" : "Cooldown"}
                      </Badge>
                      <Badge variant="outline" className={cn(
                        d.availability === "Available" && "border-success text-success",
                        d.availability === "Busy" && "border-warning text-warning",
                        d.availability === "Unreachable" && "border-muted text-muted-foreground"
                      )}>{d.availability}</Badge>
                    </div>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  <Button size="sm" variant="outline" onClick={() => toast.success(`Notification sent to ${d.name}`)}><Bell className="h-3.5 w-3.5 mr-1" />Notify</Button>
                  <Button size="sm" variant="outline"><Phone className="h-3.5 w-3.5 mr-1" />Call</Button>
                  <Button size="sm" className="gradient-brand text-white"><User className="h-3.5 w-3.5 mr-1" />Profile</Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
