import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { projects } from "@/lib/data";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Luxury Builder Projects in Dehradun — Dehradun Property Hub" },
      { name: "description", content: "Discover premium under-construction and new-launch projects in Dehradun. Verified builders, transparent pricing, and amenity-rich communities across the Doon Valley." },
      { property: "og:title", content: "Builder Projects — Dehradun Property Hub" },
      { property: "og:description", content: "Premium new-launch and under-construction projects in Dehradun." },
      { property: "og:url", content: "/projects" },
    ],
    links: [{ rel: "canonical", href: "/projects" }],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <div className="bg-background min-h-screen">
      <Navbar />
      <header className="bg-card border-b border-foreground/5 py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <span className="text-accent text-xs font-semibold uppercase tracking-[0.2em]">Builder Portfolio</span>
          <h1 className="font-display text-4xl md:text-6xl mt-3 text-foreground max-w-2xl">
            New Launches & Premium Projects
          </h1>
          <p className="text-sm text-muted-foreground mt-4 max-w-xl">
            Hand-picked developments from builders who respect the valley's topography and architectural heritage.
          </p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 space-y-24">
        {projects.map((p, i) => (
          <article key={p.slug} className={`grid md:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "md:[direction:rtl]" : ""}`}>
            <div className="aspect-[4/3] overflow-hidden md:[direction:ltr]">
              <img src={p.image} alt={`${p.name} by ${p.builder}`} loading="lazy" width={1280} height={800} className="w-full h-full object-cover" />
            </div>
            <div className="md:[direction:ltr]">
              <p className="text-[10px] uppercase tracking-[0.2em] text-accent font-bold mb-3">{p.builder} · {p.status}</p>
              <h2 className="font-display text-4xl text-foreground mb-4">{p.name}</h2>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">{p.blurb}</p>
              <dl className="grid grid-cols-3 gap-4 py-4 border-y border-foreground/10 mb-6">
                <div><dt className="text-[10px] uppercase tracking-widest text-muted-foreground">From</dt><dd className="text-sm font-semibold text-primary">₹{p.priceFromCr} Cr</dd></div>
                <div><dt className="text-[10px] uppercase tracking-widest text-muted-foreground">Possession</dt><dd className="text-sm font-semibold text-foreground">{p.possession}</dd></div>
                <div><dt className="text-[10px] uppercase tracking-widest text-muted-foreground">Configuration</dt><dd className="text-sm font-semibold text-foreground">{p.unitTypes}</dd></div>
              </dl>
              <ul className="flex flex-wrap gap-2 mb-8">
                {p.amenities.map((a) => (
                  <li key={a} className="text-[10px] uppercase tracking-widest border border-foreground/15 px-3 py-1.5 text-foreground/80">{a}</li>
                ))}
              </ul>
              <button className="inline-block bg-primary text-primary-foreground px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] hover:bg-accent hover:text-accent-foreground transition-colors">
                Request Project Brochure
              </button>
            </div>
          </article>
        ))}
      </div>
      <Footer />
    </div>
  );
}
