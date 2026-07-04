import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Droplet, ShieldCheck, Sparkles, ArrowRight, Mail, Lock } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export const Route = createFileRoute("/")({
  component: LoginPage,
});

function LoginPage() {
  const nav = useNavigate();
  const [loading, setLoading] = useState(false);

  return (
    <div className="min-h-screen w-full bg-background gradient-hero relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
      {/* Floating orbs */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 -left-20 h-72 w-72 rounded-full bg-primary/20 blur-3xl"
      />
      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 right-0 h-96 w-96 rounded-full bg-info/20 blur-3xl"
      />

      <div className="relative z-10 min-h-screen grid lg:grid-cols-2">
        {/* Left — brand */}
        <div className="hidden lg:flex flex-col justify-between p-12">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-2xl gradient-brand grid place-items-center shadow-glow">
              <Droplet className="h-6 w-6 text-white" fill="currentColor" />
            </div>
            <div>
              <p className="font-display text-xl font-bold">Blood<span className="text-gradient">IQ</span></p>
              <p className="text-xs text-muted-foreground uppercase tracking-widest">AI Intelligence</p>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-lg"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 backdrop-blur px-3 py-1 text-xs font-medium">
              <Sparkles className="h-3.5 w-3.5 text-primary" /> AI-powered decision support
            </span>
            <h1 className="mt-6 text-5xl xl:text-6xl font-bold tracking-tight leading-[1.05]">
              Predict. Prevent. <br />
              <span className="text-gradient">Save Lives.</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              The intelligence layer for modern blood banks — forecast shortages, optimize expiry,
              and match donors in real time.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-4">
              {[
                { k: "98.4%", v: "Forecast accuracy" },
                { k: "1.2M+", v: "Units optimized" },
                { k: "340+", v: "Partner hospitals" },
              ].map((s) => (
                <div key={s.v} className="rounded-2xl border border-border bg-card/60 backdrop-blur p-4">
                  <p className="text-2xl font-bold text-gradient">{s.k}</p>
                  <p className="text-xs text-muted-foreground mt-1">{s.v}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} BloodIQ · Team BloodFlow AI
          </p>
        </div>

        {/* Right — form */}
        <div className="flex items-center justify-center p-6 md:p-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-md rounded-3xl border border-border bg-card/70 backdrop-blur-2xl p-8 md:p-10 shadow-elegant"
          >
            <div className="lg:hidden flex items-center gap-2.5 mb-8">
              <div className="h-10 w-10 rounded-xl gradient-brand grid place-items-center">
                <Droplet className="h-5 w-5 text-white" fill="currentColor" />
              </div>
              <span className="font-display text-xl font-bold">Blood<span className="text-gradient">IQ</span></span>
            </div>

            <h2 className="text-2xl font-bold tracking-tight">Welcome back</h2>
            <p className="text-sm text-muted-foreground mt-1">Sign in to your BloodIQ workspace.</p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setLoading(true);
                setTimeout(() => {
                  toast.success("Welcome, Dr. Nair", { description: "Signed in to Apollo Andheri." });
                  nav({ to: "/dashboard" });
                }, 800);
              }}
              className="mt-8 space-y-4"
            >
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="email" type="email" defaultValue="priya.nair@apollo.health" className="pl-9 h-11" required />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <button type="button" className="text-xs text-primary hover:underline">Forgot password?</button>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="password" type="password" defaultValue="demo-password" className="pl-9 h-11" required />
                </div>
              </div>

              <Button type="submit" disabled={loading} className="w-full h-11 gradient-brand text-white shadow-elegant hover:shadow-glow transition-shadow">
                {loading ? "Signing in…" : (<>Sign in <ArrowRight className="ml-2 h-4 w-4" /></>)}
              </Button>

              <div className="flex items-center gap-2 text-xs text-muted-foreground pt-1">
                <ShieldCheck className="h-3.5 w-3.5 text-success" />
                HIPAA-grade encryption · SOC 2 Type II
              </div>
            </form>

            <p className="mt-8 text-center text-xs text-muted-foreground">
              New to BloodIQ? <span className="text-primary font-medium cursor-pointer hover:underline">Request access</span>
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
