import { Link } from "@tanstack/react-router";
import { Droplet } from "lucide-react";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/dashboard" className="flex items-center gap-2.5 group">
      <div className="relative flex h-9 w-9 items-center justify-center rounded-xl gradient-brand shadow-glow transition-transform group-hover:scale-105">
        <Droplet className="h-5 w-5 text-white" strokeWidth={2.5} fill="currentColor" />
        <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-success ring-2 ring-background" />
      </div>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-lg font-bold tracking-tight">
            Blood<span className="text-gradient">IQ</span>
          </span>
          <span className="text-[10px] font-medium text-muted-foreground tracking-wider uppercase">
            AI Intelligence
          </span>
        </div>
      )}
    </Link>
  );
}
