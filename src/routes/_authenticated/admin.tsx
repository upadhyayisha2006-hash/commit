import { createFileRoute, redirect } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/admin")({
  ssr: false,
  beforeLoad: async () => {
    const { data: u } = await supabase.auth.getUser();
    if (!u.user) throw redirect({ to: "/auth" });
    const { data: role } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", u.user.id)
      .eq("role", "admin")
      .maybeSingle();
    if (!role) throw redirect({ to: "/unauthorized" });
  },
  head: () => ({ meta: [{ title: "Admin — Dehradun Property Hub" }, { name: "robots", content: "noindex" }] }),
  component: AdminPage,
});

function AdminPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-12 lg:py-24">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent mb-3">Administrator</p>
          <h1 className="font-display text-5xl text-foreground mb-2 flex items-center gap-3">
            <ShieldCheck className="h-10 w-10 text-accent" /> Admin Console
          </h1>
          <p className="text-sm text-muted-foreground mb-12">Verification workflows, listing moderation, and broker approvals will live here.</p>
        </motion.div>
        <div className="bg-card border border-foreground/5 p-12 text-center shadow-card">
          <p className="font-display text-2xl text-foreground mb-2">Admin tooling — coming soon</p>
          <p className="text-sm text-muted-foreground">Role-gated route confirmed. RBAC enforced via the secure <code className="text-accent">user_roles</code> table.</p>
        </div>
      </div>
    </div>
  );
}
