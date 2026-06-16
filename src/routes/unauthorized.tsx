import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/unauthorized")({
  head: () => ({
    meta: [
      { title: "Access Denied — Dehradun Property Hub" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="text-[10px] uppercase tracking-[0.2em] text-accent font-bold mb-4">Error 403</p>
        <h1 className="font-display text-6xl text-foreground mb-4">Access denied</h1>
        <p className="text-sm text-muted-foreground mb-8">
          You don't have permission to view this page. If you think this is a mistake, contact the administrator.
        </p>
        <Link to="/" className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-[0.18em] hover:bg-accent hover:text-accent-foreground transition-colors">
          Return Home
        </Link>
      </div>
    </div>
  ),
});
