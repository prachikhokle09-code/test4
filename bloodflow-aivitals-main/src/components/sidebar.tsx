import { Link, useRouterState } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  LayoutDashboard, Brain, Droplets, Clock3, Users, Sparkles, BarChart3, Settings, ChevronLeft, LogOut,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";

const nav = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/prediction", label: "AI Prediction", icon: Brain },
  { to: "/inventory", label: "Inventory", icon: Droplets },
  { to: "/expiry", label: "Expiry Optimizer", icon: Clock3 },
  { to: "/donors", label: "Donor Matching", icon: Users },
  { to: "/recommendations", label: "Recommendations", icon: Sparkles },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/settings", label: "Settings", icon: Settings },
] as const;

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = useRouterState({ select: s => s.location.pathname });

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 76 : 260 }}
      transition={{ type: "spring", stiffness: 260, damping: 30 }}
      className="sticky top-0 h-screen shrink-0 border-r border-sidebar-border bg-sidebar/80 backdrop-blur-xl z-40 hidden md:flex flex-col"
    >
      <div className={cn("flex items-center px-4 h-16 border-b border-sidebar-border", collapsed && "justify-center px-0")}>
        <Logo compact={collapsed} />
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {nav.map(({ to, label, icon: Icon }) => {
          const active = pathname === to || (to !== "/dashboard" && pathname.startsWith(to));
          return (
            <Link
              key={to}
              to={to}
              className={cn(
                "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
                active
                  ? "text-primary-foreground shadow-elegant"
                  : "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent",
                collapsed && "justify-center px-0"
              )}
            >
              {active && (
                <motion.span
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-xl gradient-brand"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <Icon className={cn("relative h-[18px] w-[18px] shrink-0", active && "text-white")} />
              {!collapsed && <span className="relative">{label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-sidebar-border space-y-2">
        <button
          onClick={() => setCollapsed(v => !v)}
          className={cn(
            "flex items-center gap-3 w-full rounded-xl px-3 py-2 text-sm text-sidebar-foreground/70 hover:bg-sidebar-accent transition-colors",
            collapsed && "justify-center px-0"
          )}
        >
          <ChevronLeft className={cn("h-4 w-4 transition-transform", collapsed && "rotate-180")} />
          {!collapsed && <span>Collapse</span>}
        </button>
        <Link
          to="/"
          className={cn(
            "flex items-center gap-3 w-full rounded-xl px-3 py-2 text-sm text-sidebar-foreground/70 hover:bg-sidebar-accent transition-colors",
            collapsed && "justify-center px-0"
          )}
        >
          <LogOut className="h-4 w-4" />
          {!collapsed && <span>Sign out</span>}
        </Link>
      </div>
    </motion.aside>
  );
}
