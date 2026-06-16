import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { resetSchema, type ResetValues } from "@/lib/auth-schemas";
import { AuthCard } from "@/components/site/AuthCard";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Set New Password — Dehradun Property Hub" },
      { name: "description", content: "Choose a new password to regain access to your account." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ResetPage,
});

function ResetPage() {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting, isValid } } =
    useForm<ResetValues>({ resolver: zodResolver(resetSchema), mode: "onChange" });

  async function onSubmit(v: ResetValues) {
    const { error } = await supabase.auth.updateUser({ password: v.password });
    if (error) { toast.error(error.message); return; }
    toast.success("Password updated");
    navigate({ to: "/dashboard" });
  }

  return (
    <AuthCard title="Set a new password" subtitle="Choose a strong password you haven't used before.">
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground/70 mb-1.5">New password</label>
          <input type="password" autoComplete="new-password" className="w-full bg-transparent border border-foreground/15 px-3.5 py-2.5 text-sm focus:border-accent focus:outline-none" {...register("password")} />
          {errors.password && <p className="mt-1 text-xs text-destructive">{errors.password.message}</p>}
        </div>
        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground/70 mb-1.5">Confirm password</label>
          <input type="password" autoComplete="new-password" className="w-full bg-transparent border border-foreground/15 px-3.5 py-2.5 text-sm focus:border-accent focus:outline-none" {...register("confirmPassword")} />
          {errors.confirmPassword && <p className="mt-1 text-xs text-destructive">{errors.confirmPassword.message}</p>}
        </div>
        <button
          type="submit"
          disabled={isSubmitting || !isValid}
          className="w-full inline-flex items-center justify-center gap-2 py-3 bg-primary text-primary-foreground text-[11px] font-semibold uppercase tracking-[0.18em] hover:bg-accent hover:text-accent-foreground transition-colors disabled:opacity-50"
        >
          {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
          {isSubmitting ? "Updating…" : "Update password"}
        </button>
      </form>
    </AuthCard>
  );
}
