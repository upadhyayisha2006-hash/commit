import { createFileRoute, Link, useNavigate, redirect } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { loginSchema, signupSchema, passwordStrength, type LoginValues, type SignupValues } from "@/lib/auth-schemas";
import { AuthCard } from "@/components/site/AuthCard";

type Search = { redirect?: string; mode?: "login" | "signup" };

export const Route = createFileRoute("/auth")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    redirect: typeof s.redirect === "string" ? s.redirect : undefined,
    mode: s.mode === "signup" ? "signup" : "login",
  }),
  head: () => ({
    meta: [
      { title: "Sign In or Sign Up — Dehradun Property Hub" },
      { name: "description", content: "Access your Dehradun Property Hub account to save listings, manage inquiries, and contact brokers." },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const { mode = "login" } = Route.useSearch();
  const [tab, setTab] = useState<"login" | "signup">(mode);
  return (
    <AuthCard
      title={tab === "login" ? "Welcome back" : "Create your account"}
      subtitle={tab === "login" ? "Sign in to manage your property journey." : "Save listings, contact brokers, and track inquiries."}
    >
      <div className="grid grid-cols-2 mb-6 border border-foreground/10 text-[11px] font-semibold uppercase tracking-[0.18em]">
        <button
          onClick={() => setTab("login")}
          className={`py-2.5 transition-colors ${tab === "login" ? "bg-primary text-primary-foreground" : "text-foreground/60 hover:text-foreground"}`}
        >Sign in</button>
        <button
          onClick={() => setTab("signup")}
          className={`py-2.5 transition-colors ${tab === "signup" ? "bg-primary text-primary-foreground" : "text-foreground/60 hover:text-foreground"}`}
        >Sign up</button>
      </div>
      {tab === "login" ? <LoginForm /> : <SignupForm onDone={() => setTab("login")} />}
    </AuthCard>
  );
}

const fieldCls =
  "w-full bg-transparent border border-foreground/15 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none transition-colors";
const labelCls = "block text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground/70 mb-1.5";
const errCls = "mt-1 text-xs text-destructive";

function LoginForm() {
  const navigate = useNavigate();
  const { redirect: redirectTo } = Route.useSearch();
  const [showPw, setShowPw] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting, isValid } } =
    useForm<LoginValues>({ resolver: zodResolver(loginSchema), mode: "onChange", defaultValues: { remember: true } });

  async function onSubmit(v: LoginValues) {
    const { error } = await supabase.auth.signInWithPassword({ email: v.email, password: v.password });
    if (error) { toast.error(error.message || "Invalid credentials"); return; }
    toast.success("Signed in");
    navigate({ to: (redirectTo as "/dashboard") || "/dashboard" });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div>
        <label className={labelCls} htmlFor="email">Email</label>
        <input id="email" type="email" autoComplete="email" className={fieldCls} {...register("email")} />
        {errors.email && <p className={errCls}>{errors.email.message}</p>}
      </div>
      <div>
        <label className={labelCls} htmlFor="password">Password</label>
        <div className="relative">
          <input
            id="password"
            type={showPw ? "text" : "password"}
            autoComplete="current-password"
            className={`${fieldCls} pr-10`}
            {...register("password")}
          />
          <button type="button" onClick={() => setShowPw((s) => !s)} aria-label="Toggle password visibility"
            className="absolute right-2 top-1/2 -translate-y-1/2 text-foreground/50 hover:text-foreground">
            {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
        {errors.password && <p className={errCls}>{errors.password.message}</p>}
      </div>
      <div className="flex items-center justify-between text-xs">
        <label className="inline-flex items-center gap-2 cursor-pointer text-foreground/70">
          <input type="checkbox" {...register("remember")} className="h-3.5 w-3.5 accent-[color:var(--accent)]" />
          Remember me
        </label>
        <Link to="/forgot-password" className="text-accent hover:underline">Forgot password?</Link>
      </div>
      <button
        type="submit"
        disabled={isSubmitting || !isValid}
        className="w-full inline-flex items-center justify-center gap-2 py-3 bg-primary text-primary-foreground text-[11px] font-semibold uppercase tracking-[0.18em] hover:bg-accent hover:text-accent-foreground transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
        {isSubmitting ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}

function SignupForm({ onDone }: { onDone: () => void }) {
  const [showPw, setShowPw] = useState(false);
  const { register, handleSubmit, watch, formState: { errors, isSubmitting, isValid } } =
    useForm<SignupValues>({ resolver: zodResolver(signupSchema), mode: "onChange" });
  const pw = watch("password") || "";
  const strength = passwordStrength(pw);

  async function onSubmit(v: SignupValues) {
    const redirectUrl = `${window.location.origin}/dashboard`;
    const { error } = await supabase.auth.signUp({
      email: v.email,
      password: v.password,
      options: {
        emailRedirectTo: redirectUrl,
        data: { full_name: v.fullName, phone: v.phone },
      },
    });
    if (error) { toast.error(error.message); return; }
    toast.success("Account created — you can now sign in");
    onDone();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div>
        <label className={labelCls}>Full name</label>
        <input className={fieldCls} autoComplete="name" {...register("fullName")} />
        {errors.fullName && <p className={errCls}>{errors.fullName.message}</p>}
      </div>
      <div>
        <label className={labelCls}>Email</label>
        <input type="email" autoComplete="email" className={fieldCls} {...register("email")} />
        {errors.email && <p className={errCls}>{errors.email.message}</p>}
      </div>
      <div>
        <label className={labelCls}>Phone (Indian mobile)</label>
        <input type="tel" inputMode="numeric" autoComplete="tel" placeholder="9876543210" className={fieldCls} {...register("phone")} />
        {errors.phone && <p className={errCls}>{errors.phone.message}</p>}
      </div>
      <div>
        <label className={labelCls}>Password</label>
        <div className="relative">
          <input
            type={showPw ? "text" : "password"}
            autoComplete="new-password"
            className={`${fieldCls} pr-10`}
            {...register("password")}
          />
          <button type="button" onClick={() => setShowPw((s) => !s)} aria-label="Toggle password visibility"
            className="absolute right-2 top-1/2 -translate-y-1/2 text-foreground/50 hover:text-foreground">
            {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
        {pw && (
          <div className="mt-2 flex items-center gap-2">
            <div className="flex-1 h-1 bg-foreground/10 overflow-hidden">
              <div className={`h-full transition-all ${["bg-destructive","bg-destructive","bg-accent","bg-primary","bg-primary"][strength.score]}`} style={{ width: `${(strength.score / 4) * 100}%` }} />
            </div>
            <span className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">{strength.label}</span>
          </div>
        )}
        {errors.password && <p className={errCls}>{errors.password.message}</p>}
      </div>
      <div>
        <label className={labelCls}>Confirm password</label>
        <input type={showPw ? "text" : "password"} autoComplete="new-password" className={fieldCls} {...register("confirmPassword")} />
        {errors.confirmPassword && <p className={errCls}>{errors.confirmPassword.message}</p>}
      </div>
      <button
        type="submit"
        disabled={isSubmitting || !isValid}
        className="w-full inline-flex items-center justify-center gap-2 py-3 bg-primary text-primary-foreground text-[11px] font-semibold uppercase tracking-[0.18em] hover:bg-accent hover:text-accent-foreground transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
        {isSubmitting ? "Creating account…" : "Create account"}
      </button>
    </form>
  );
}
