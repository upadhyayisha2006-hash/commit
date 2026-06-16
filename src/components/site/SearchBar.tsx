import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";

export function SearchBar({ variant = "hero" }: { variant?: "hero" | "compact" }) {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [type, setType] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate({
      to: "/properties",
      search: { q: q || undefined, type: type || undefined },
    });
  };

  const onHero = variant === "hero";

  return (
    <form
      onSubmit={submit}
      className={`${
        onHero ? "bg-card/95 shadow-[var(--shadow-elegant)]" : "bg-card border border-border"
      } p-2 flex flex-col md:flex-row items-stretch gap-2 max-w-3xl mx-auto`}
    >
      <div className="flex-1 px-4 py-3 md:border-r border-foreground/10 text-left">
        <label className="block text-[10px] uppercase tracking-[0.15em] text-accent font-bold mb-1">
          Location
        </label>
        <input
          type="text"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Rajpur Road, Sahastradhara..."
          className="w-full bg-transparent outline-none text-sm placeholder:text-muted-foreground/60"
        />
      </div>
      <div className="flex-1 px-4 py-3 md:border-r border-foreground/10 text-left">
        <label className="block text-[10px] uppercase tracking-[0.15em] text-accent font-bold mb-1">
          Property Type
        </label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="w-full bg-transparent outline-none text-sm"
        >
          <option value="">All Types</option>
          <option value="Villa">Villa</option>
          <option value="Apartment">Apartment</option>
          <option value="Bungalow">Bungalow</option>
          <option value="Plot">Plot</option>
          <option value="Commercial">Commercial</option>
        </select>
      </div>
      <button
        type="submit"
        className="px-10 py-4 bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-[0.18em] hover:bg-accent hover:text-accent-foreground transition-colors"
      >
        Search
      </button>
    </form>
  );
}
