import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Heart, Home, MessageSquare, Sparkles } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — Dehradun Property Hub" }, { name: "robots", content: "noindex" }] }),
  component: DashboardPage,
});

function DashboardPage() {
  const { data: profile, isLoading } = useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      const { data: u } = await supabase.auth.getUser();
      if (!u.user) return null;
      const { data } = await supabase.from("profiles").select("*").eq("id", u.user.id).maybeSingle();
      return data;
    },
  });

  const stats = [
    { label: "Saved properties", value: 0, icon: Heart },
    { label: "Active inquiries", value: 0, icon: MessageSquare },
    { label: "Properties listed", value: 0, icon: Home },
    { label: "Profile views", value: 0, icon: Sparkles },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-12 lg:py-24">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent mb-3">Dashboard</p>
          <h1 className="font-display text-5xl text-foreground mb-2">
            Welcome{isLoading ? "" : `, ${profile?.full_name?.split(" ")[0] ?? "back"}`}
          </h1>
          <p className="text-sm text-muted-foreground mb-12">Your saved properties, inquiries, and listings at a glance.</p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-12">
          {isLoading
            ? Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-32" />)
            : stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="bg-card border border-foreground/5 p-6 shadow-card"
                >
                  <s.icon className="h-5 w-5 text-accent mb-4" />
                  <p className="font-display text-4xl text-foreground">{s.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
                </motion.div>
              ))}
        </div>

        <div className="bg-card border border-foreground/5 p-12 text-center shadow-card">
          <p className="font-display text-2xl text-foreground mb-2">No saved properties yet</p>
          <p className="text-sm text-muted-foreground mb-6">Browse our curated collection and save your favourites.</p>
          <Link to="/properties" className="inline-flex px-6 py-3 bg-primary text-primary-foreground text-[11px] font-semibold uppercase tracking-[0.18em] hover:bg-accent hover:text-accent-foreground transition-colors">
            Browse Properties
          </Link>
        </div>
      </div>
    </div>
  );
}
