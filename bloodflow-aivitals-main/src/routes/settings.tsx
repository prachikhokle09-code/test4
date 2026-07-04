import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { motion } from "framer-motion";
import { Bell, Building2, Shield, User, Palette, Database } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { useTheme } from "@/components/theme-provider";
import { toast } from "sonner";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings — BloodIQ" }] }),
  component: SettingsPage,
});

function SettingsPage() {
  const { theme, toggle } = useTheme();
  return (
    <AppShell title="Settings" subtitle="Workspace, preferences & integrations">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <motion.aside initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
          className="rounded-2xl border border-border bg-card p-4 shadow-card h-fit sticky top-24">
          {[
            { icon: User, label: "Profile" },
            { icon: Building2, label: "Organization" },
            { icon: Bell, label: "Notifications" },
            { icon: Palette, label: "Appearance" },
            { icon: Shield, label: "Security" },
            { icon: Database, label: "Integrations" },
          ].map((i, idx) => (
            <button key={i.label} className={`w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${idx === 0 ? "bg-primary/10 text-primary" : "hover:bg-muted"}`}>
              <i.icon className="h-4 w-4" />{i.label}
            </button>
          ))}
        </motion.aside>

        <div className="lg:col-span-3 space-y-6">
          <motion.section initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-border bg-card p-6 shadow-card">
            <h3 className="font-semibold">Profile</h3>
            <p className="text-xs text-muted-foreground">Personal information for your account.</p>
            <Separator className="my-5" />
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16 ring-2 ring-border">
                <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Dr%20Priya" />
                <AvatarFallback>PN</AvatarFallback>
              </Avatar>
              <div>
                <Button size="sm" variant="outline">Upload photo</Button>
                <p className="text-xs text-muted-foreground mt-2">PNG or JPG, up to 2MB.</p>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2"><Label>Full name</Label><Input defaultValue="Dr. Priya Nair" /></div>
              <div className="space-y-2"><Label>Role</Label><Input defaultValue="Chief Transfusion Officer" /></div>
              <div className="space-y-2"><Label>Email</Label><Input defaultValue="priya.nair@apollo.health" /></div>
              <div className="space-y-2"><Label>Phone</Label><Input defaultValue="+91 98200 12345" /></div>
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <Button variant="outline">Cancel</Button>
              <Button className="gradient-brand text-white" onClick={() => toast.success("Profile updated")}>Save changes</Button>
            </div>
          </motion.section>

          <motion.section initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="rounded-2xl border border-border bg-card p-6 shadow-card">
            <h3 className="font-semibold">Appearance</h3>
            <p className="text-xs text-muted-foreground">Customize how BloodIQ looks for you.</p>
            <Separator className="my-5" />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Dark mode</p>
                <p className="text-xs text-muted-foreground">Reduce eye strain during night shifts.</p>
              </div>
              <Switch checked={theme === "dark"} onCheckedChange={toggle} />
            </div>
          </motion.section>

          <motion.section initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
            className="rounded-2xl border border-border bg-card p-6 shadow-card">
            <h3 className="font-semibold">Notifications</h3>
            <p className="text-xs text-muted-foreground">Choose what deserves your attention.</p>
            <Separator className="my-5" />
            {[
              ["Emergency alerts", "Critical shortage & urgent requests", true],
              ["AI insights", "Weekly digest & anomaly detection", true],
              ["Expiry warnings", "Units expiring within 72h", true],
              ["Donor confirmations", "When a donor accepts a request", false],
            ].map(([t, d, on]) => (
              <div key={t as string} className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm font-medium">{t}</p>
                  <p className="text-xs text-muted-foreground">{d}</p>
                </div>
                <Switch defaultChecked={on as boolean} />
              </div>
            ))}
          </motion.section>
        </div>
      </div>
    </AppShell>
  );
}
