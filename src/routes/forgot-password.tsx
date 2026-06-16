import { createFileRoute, Link } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { forgotSchema, type ForgotValues } from "@/lib/auth-schemas";
import { AuthCard } from "@/components/site/AuthCard";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({
    meta: [
      { title: "Reset Password — Dehradun Property Hub" },
      { name: "description", content: "Receive a secure reset link to set a new password for your account." },
    ],
  }),
  component: ForgotPage,
});

function ForgotPage() {
  const { register, handleSubmit, formState: { errors, isSubmitting, isSubmitSuccessful, isValid } } =
    useForm<ForgotValues>({ resolver: zodResolver(forgotSchema), mode: "onChange" });

  async function onSubmit(v: ForgotValues) {
    const { error } = await supabase.auth.resetPasswordForEmail(v.email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    if (error) { toast.error(error.message); return; }
    toast.success("Reset link sent — check your inbox");
  }

  return (
    <AuthCard title="Forgot your password?" subtitle="Enter your email and we'll send you a secure reset link.">
      {isSubmitSuccessful ? (
        <div className="text-center py-6">
          <p className="text-sm text-foreground/80 mb-6">If an account exists for that address, you'll receive a reset link shortly.</p>
          <Link to="/auth" className="inline-flex px-5 py-2.5 bg-primary text-primary-foreground text-[11px] font-semibold uppercase tracking-[0.18em] hover:bg-accent hover:text-accent-foreground transition-colors">
            Back to sign in
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground/70 mb-1.5">Email</label>
            <input type="email" autoComplete="email" className="w-full bg-transparent border border-foreground/15 px-3.5 py-2.5 text-sm focus:border-accent focus:outline-none" {...register("email")} />
            {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email.message}</p>}
          </div>
          <button
            type="submit"
            disabled={isSubmitting || !isValid}
            className="w-full inline-flex items-center justify-center gap-2 py-3 bg-primary text-primary-foreground text-[11px] font-semibold uppercase tracking-[0.18em] hover:bg-accent hover:text-accent-foreground transition-colors disabled:opacity-50"
          >
            {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
            {isSubmitting ? "Sending…" : "Send reset link"}
          </button>
          <p className="text-center text-xs text-muted-foreground">
            Remembered it? <Link to="/auth" className="text-accent hover:underline">Sign in</Link>
          </p>
        </form>
      )}
    </AuthCard>
  );
}
