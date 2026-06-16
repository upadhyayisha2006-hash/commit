import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";

export const Route = createFileRoute("/_authenticated/profile")({
  head: () => ({ meta: [{ title: "Your Profile — Dehradun Property Hub" }, { name: "robots", content: "noindex" }] }),
  component: ProfilePage,
});

const schema = z.object({
  full_name: z.string().trim().min(2, "Name is too short").max(80),
  phone: z.string().trim().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
});
type Values = z.infer<typeof schema>;

function ProfilePage() {
  const qc = useQueryClient();
  const { data: profile, isLoading } = useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      const { data: u } = await supabase.auth.getUser();
      if (!u.user) return null;
      const { data } = await supabase.from("profiles").select("*").eq("id", u.user.id).maybeSingle();
      return data;
    },
  });

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-3xl px-6 py-16 lg:px-12 lg:py-24">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent mb-3">Account</p>
          <h1 className="font-display text-5xl text-foreground mb-12">Your profile</h1>
        </motion.div>

        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-12" />
            <Skeleton className="h-12" />
            <Skeleton className="h-12" />
          </div>
        ) : profile ? (
          <ProfileForm
            initial={{ full_name: profile.full_name ?? "", phone: profile.phone ?? "" }}
            email={profile.email ?? ""}
            onSaved={() => qc.invalidateQueries({ queryKey: ["profile"] })}
          />
        ) : null}
      </div>
    </div>
  );
}

function ProfileForm({ initial, email, onSaved }: { initial: Values; email: string; onSaved: () => void }) {
  const { register, handleSubmit, formState: { errors, isSubmitting, isValid, isDirty } } =
    useForm<Values>({ resolver: zodResolver(schema), mode: "onChange", defaultValues: initial });

  async function onSubmit(v: Values) {
    const { data: u } = await supabase.auth.getUser();
    if (!u.user) return;
    const { error } = await supabase.from("profiles").update(v).eq("id", u.user.id);
    if (error) { toast.error(error.message); return; }
    toast.success("Profile updated");
    onSaved();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-card border border-foreground/5 p-8 shadow-card space-y-5">
      <div>
        <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground/70 mb-1.5">Email</label>
        <input value={email} disabled className="w-full bg-muted border border-foreground/10 px-3.5 py-2.5 text-sm text-muted-foreground" />
      </div>
      <div>
        <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground/70 mb-1.5">Full name</label>
        <input className="w-full bg-transparent border border-foreground/15 px-3.5 py-2.5 text-sm focus:border-accent focus:outline-none" {...register("full_name")} />
        {errors.full_name && <p className="mt-1 text-xs text-destructive">{errors.full_name.message}</p>}
      </div>
      <div>
        <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground/70 mb-1.5">Phone</label>
        <input type="tel" inputMode="numeric" className="w-full bg-transparent border border-foreground/15 px-3.5 py-2.5 text-sm focus:border-accent focus:outline-none" {...register("phone")} />
        {errors.phone && <p className="mt-1 text-xs text-destructive">{errors.phone.message}</p>}
      </div>
      <button
        type="submit"
        disabled={isSubmitting || !isValid || !isDirty}
        className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground text-[11px] font-semibold uppercase tracking-[0.18em] hover:bg-accent hover:text-accent-foreground transition-colors disabled:opacity-50"
      >
        {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
        {isSubmitting ? "Saving…" : "Save changes"}
      </button>
    </form>
  );
}
