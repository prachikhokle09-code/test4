import { Bell, Moon, Search, Sun } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useTheme } from "./theme-provider";
import { notifications } from "@/lib/data";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const typeColor: Record<string, string> = {
  emergency: "bg-destructive/15 text-destructive",
  expiry: "bg-warning/15 text-warning-foreground dark:text-warning",
  ai: "bg-info/15 text-info",
  donor: "bg-success/15 text-success-foreground dark:text-success",
  hospital: "bg-primary/15 text-primary",
};

export function Topbar({ title, subtitle }: { title: string; subtitle?: string }) {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-background/70 backdrop-blur-xl px-4 md:px-6">
      <div className="flex-1 min-w-0">
        <h1 className="text-base md:text-lg font-semibold tracking-tight truncate">{title}</h1>
        {subtitle && <p className="text-xs text-muted-foreground truncate">{subtitle}</p>}
      </div>

      <div className="hidden md:flex relative w-72">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search patients, donors, units…" className="pl-9 h-9 bg-muted/50 border-0" />
      </div>

      <button
        onClick={toggle}
        className="h-9 w-9 rounded-xl border border-border bg-card hover:bg-accent grid place-items-center transition-colors"
        aria-label="Toggle theme"
      >
        {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <button className="relative h-9 w-9 rounded-xl border border-border bg-card hover:bg-accent grid place-items-center transition-colors">
            <Bell className="h-4 w-4" />
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-primary animate-pulse" />
          </button>
        </SheetTrigger>
        <SheetContent className="w-full sm:max-w-md p-0">
          <SheetHeader className="p-6 border-b">
            <SheetTitle className="flex items-center justify-between">
              Notifications
              <Badge variant="secondary" className="rounded-full">{notifications.length} new</Badge>
            </SheetTitle>
          </SheetHeader>
          <div className="p-4 space-y-3 overflow-y-auto">
            {notifications.map((n, i) => (
              <motion.div
                key={n.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="rounded-2xl border border-border p-4 hover:shadow-card transition-shadow bg-card"
              >
                <div className="flex items-start gap-3">
                  <span className={cn("h-9 w-9 shrink-0 rounded-xl grid place-items-center text-xs font-semibold uppercase", typeColor[n.type])}>
                    {n.type.slice(0,2)}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold">{n.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{n.desc}</p>
                    <p className="text-[10px] text-muted-foreground mt-2 uppercase tracking-wide">{n.time}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </SheetContent>
      </Sheet>

      <Avatar className="h-9 w-9 ring-2 ring-border">
        <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Dr%20Priya" />
        <AvatarFallback>PN</AvatarFallback>
      </Avatar>
    </header>
  );
}
