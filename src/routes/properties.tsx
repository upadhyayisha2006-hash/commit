import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { z } from "zod";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { PropertyCard } from "@/components/site/PropertyCard";
import { properties } from "@/lib/data";

const searchSchema = z.object({
  q: z.string().optional(),
  type: z.string().optional(),
  listing: z.enum(["Buy", "Rent"]).optional(),
  minBhk: z.coerce.number().optional(),
  sort: z.enum(["newest", "price-asc", "price-desc"]).optional(),
});

export const Route = createFileRoute("/properties")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Properties for Sale & Rent in Dehradun — Dehradun Property Hub" },
      { name: "description", content: "Browse verified luxury villas, apartments, and bungalows for sale and rent across Dehradun. Filter by locality, BHK, price, and property type." },
      { property: "og:title", content: "Properties in Dehradun — Luxury Listings" },
      { property: "og:description", content: "Browse verified luxury properties across the Doon Valley." },
      { property: "og:url", content: "/properties" },
    ],
    links: [{ rel: "canonical", href: "/properties" }],
  }),
  component: PropertiesPage,
});

function PropertiesPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [q, setQ] = useState(search.q ?? "");

  const filtered = useMemo(() => {
    let list = properties.slice();
    const term = (search.q ?? q).trim().toLowerCase();
    if (term) {
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(term) ||
          p.locality.toLowerCase().includes(term) ||
          p.city.toLowerCase().includes(term)
      );
    }
    if (search.type) list = list.filter((p) => p.type === search.type);
    if (search.minBhk) list = list.filter((p) => p.bhk >= search.minBhk!);
    if (search.sort === "price-asc") list.sort((a, b) => a.priceCr - b.priceCr);
    else if (search.sort === "price-desc") list.sort((a, b) => b.priceCr - a.priceCr);
    return list;
  }, [search, q]);

  const setParam = <K extends keyof typeof search>(k: K, v: (typeof search)[K] | undefined) => {
    navigate({ search: (prev: typeof search) => ({ ...prev, [k]: v }) });
  };

  return (
    <div className="bg-background min-h-screen">
      <Navbar />

      <header className="border-b border-foreground/5 bg-card">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
          <span className="text-accent text-xs font-semibold uppercase tracking-[0.2em]">Listings</span>
          <h1 className="font-display text-4xl md:text-5xl mt-3 text-foreground">
            Properties in Dehradun
          </h1>
          <p className="text-sm text-muted-foreground mt-2">
            {filtered.length} curated {filtered.length === 1 ? "listing" : "listings"}
          </p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-10 grid lg:grid-cols-[280px_1fr] gap-10">
        {/* Filters */}
        <aside className="space-y-8">
          <div>
            <label htmlFor="search" className="text-[10px] uppercase tracking-[0.2em] font-bold text-foreground block mb-3">Search</label>
            <input
              id="search"
              type="text"
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setParam("q", e.target.value || undefined);
              }}
              placeholder="Locality, title…"
              className="w-full bg-card border border-foreground/10 px-4 py-3 text-sm outline-none focus:border-accent"
            />
          </div>

          <div>
            <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-foreground mb-3">Property Type</h3>
            <div className="space-y-2">
              {["", "Villa", "Apartment", "Bungalow", "Plot", "Commercial"].map((t) => (
                <button
                  key={t || "all"}
                  onClick={() => setParam("type", (t || undefined) as any)}
                  className={`block w-full text-left text-sm py-1.5 px-3 transition-colors ${
                    (search.type ?? "") === t
                      ? "bg-primary text-primary-foreground"
                      : "hover:text-accent"
                  }`}
                >
                  {t || "All Types"}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-foreground mb-3">Min BHK</h3>
            <div className="flex gap-2">
              {[undefined, 2, 3, 4, 5].map((n) => (
                <button
                  key={n ?? "any"}
                  onClick={() => setParam("minBhk", n as any)}
                  className={`px-3 py-1.5 text-xs border transition-colors ${
                    search.minBhk === n
                      ? "bg-primary text-primary-foreground border-primary"
                      : "border-foreground/15 hover:border-accent"
                  }`}
                >
                  {n ? `${n}+` : "Any"}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Grid */}
        <main>
          <div className="flex items-center justify-between mb-8">
            <div className="text-xs uppercase tracking-widest text-muted-foreground">
              Showing {filtered.length} of {properties.length}
            </div>
            <select
              value={search.sort ?? ""}
              onChange={(e) => setParam("sort", (e.target.value || undefined) as any)}
              className="bg-card border border-foreground/10 px-3 py-2 text-xs uppercase tracking-widest outline-none"
            >
              <option value="">Sort: Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-24 border border-dashed border-foreground/15">
              <p className="font-display text-2xl text-foreground mb-2">No matches</p>
              <p className="text-sm text-muted-foreground mb-6">Try widening your filters.</p>
              <Link to="/properties" search={{}} className="text-accent text-xs uppercase tracking-widest font-bold">
                Clear filters →
              </Link>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-10">
              {filtered.map((p) => (
                <PropertyCard key={p.slug} property={p} />
              ))}
            </div>
          )}
        </main>
      </div>

      <Footer />
    </div>
  );
}
