import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { LogOut, User as UserIcon } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLink =
    "text-xs font-semibold uppercase tracking-[0.18em] text-foreground/70 hover:text-accent transition-colors";

  async function handleSignOut() {
    await supabase.auth.signOut();
    toast.success("Signed out");
    navigate({ to: "/" });
  }

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/85 backdrop-blur-md border-b border-foreground/5" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-12">
        <Link to="/" className="font-display text-2xl font-semibold italic tracking-tight text-primary">
          Dehradun <span className="text-accent">Property Hub</span>
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <Link to="/properties" className={navLink} activeProps={{ className: "text-accent" }}>Buy</Link>
          <Link to="/projects" className={navLink} activeProps={{ className: "text-accent" }}>Projects</Link>
          <Link to="/brokers" className={navLink} activeProps={{ className: "text-accent" }}>Brokers</Link>
          {user && (
            <Link to="/dashboard" className={navLink} activeProps={{ className: "text-accent" }}>Dashboard</Link>
          )}
          {isAdmin && (
            <Link to="/admin" className={navLink} activeProps={{ className: "text-accent" }}>Admin</Link>
          )}
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          {user ? (
            <>
              <Link
                to="/profile"
                className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-full border border-foreground/15 text-foreground/70 hover:border-accent hover:text-accent transition-colors"
                aria-label="Profile"
              >
                <UserIcon className="h-4 w-4" />
              </Link>
              <button
                onClick={handleSignOut}
                className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-[11px] font-semibold uppercase tracking-[0.18em] hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <LogOut className="h-3.5 w-3.5" /> <span className="hidden sm:inline">Sign out</span>
              </button>
            </>
          ) : (
            <Link
              to="/auth"
              className="inline-flex px-5 py-2.5 bg-primary text-primary-foreground text-[11px] font-semibold uppercase tracking-[0.18em] hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              Sign in
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
