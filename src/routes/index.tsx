import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { PropertyCard } from "@/components/site/PropertyCard";
import { SearchBar } from "@/components/site/SearchBar";
import {
  properties,
  localities,
  brokers,
  projects,
  testimonials,
  faqs,
  heroVilla,
} from "@/lib/data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dehradun Property Hub — Luxury Villas, Apartments & Estates in Dehradun" },
      { name: "description", content: "Discover curated luxury properties in Dehradun. Verified villas, apartments, and heritage estates across Rajpur Road, Sahastradhara, Mussoorie Road, and more." },
      { property: "og:title", content: "Dehradun Property Hub — Luxury Real Estate in the Doon Valley" },
      { property: "og:description", content: "Curated luxury villas, apartments, and estates in Dehradun." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <div className="bg-background text-foreground min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-[85vh] flex flex-col items-center justify-center px-6 overflow-hidden -mt-20 pt-20">
        <img
          src={heroVilla}
          alt="Luxury villa overlooking the misty Himalayan foothills of Dehradun at sunrise"
          width={1920}
          height={1080}
          className="absolute inset-0 w-full h-full object-cover -z-10"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/40 via-foreground/20 to-foreground/60 -z-10" />

        <div className="text-center max-w-4xl mx-auto reveal">
          <p className="text-[10px] uppercase tracking-[0.3em] text-accent font-semibold mb-6">
            Dehradun • Uttarakhand
          </p>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[1.05] text-white text-balance mb-10">
            Elevated Living in the<br />
            <span className="italic">Foothills of the Himalayas</span>
          </h1>
          <SearchBar />
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-24 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-accent text-xs font-semibold uppercase tracking-[0.2em]">Curated Collection</span>
            <h2 className="font-display text-4xl md:text-5xl mt-3 text-foreground">Signature Residences</h2>
          </div>
          <Link
            to="/properties"
            className="text-xs font-semibold uppercase tracking-[0.18em] border-b-2 border-accent pb-1 self-start md:self-end text-foreground hover:text-accent transition-colors"
          >
            View all listings →
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-10 lg:gap-12">
          {properties.slice(0, 3).map((p) => (
            <PropertyCard key={p.slug} property={p} />
          ))}
        </div>
      </section>

      {/* Localities */}
      <section className="bg-primary text-primary-foreground py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="mb-16 text-center">
            <span className="text-accent text-xs font-semibold uppercase tracking-[0.2em]">Where to live</span>
            <h2 className="font-display text-4xl md:text-5xl mt-3 mb-4">Prime Localities</h2>
            <p className="text-primary-foreground/70 max-w-xl mx-auto text-sm">
              The most coveted addresses in the Doon Valley, curated for those who value
              exclusivity and natural beauty.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {localities.map((loc) => (
              <div
                key={loc.slug}
                className="group relative aspect-square overflow-hidden border border-primary-foreground/10 cursor-pointer"
              >
                <img
                  src={loc.image}
                  alt={`${loc.name} neighborhood in Dehradun`}
                  loading="lazy"
                  width={800}
                  height={800}
                  className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent" />
                <div className="relative h-full flex flex-col justify-end p-5">
                  <div className="font-display text-2xl group-hover:text-accent transition-colors">{loc.name}</div>
                  <span className="text-[10px] uppercase tracking-widest opacity-60 mt-1">{loc.count} Listings</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Builder Project */}
      <section className="py-24 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="aspect-[4/3] overflow-hidden">
            <img src={projects[0].image} alt={`${projects[0].name} by ${projects[0].builder}`} loading="lazy" width={1280} height={800} className="w-full h-full object-cover" />
          </div>
          <div>
            <span className="text-accent text-xs font-semibold uppercase tracking-[0.2em]">Developer focus</span>
            <h2 className="font-display text-4xl md:text-5xl mt-3 mb-6 text-foreground">
              {projects[0].name} by {projects[0].builder}
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed mb-8">
              {projects[0].blurb}
            </p>
            <ul className="space-y-3 text-xs uppercase tracking-widest font-medium text-foreground mb-10">
              {projects[0].amenities.slice(0, 4).map((a) => (
                <li key={a} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 bg-accent" /> {a}
                </li>
              ))}
            </ul>
            <Link
              to="/projects"
              className="inline-block bg-primary text-primary-foreground px-10 py-4 text-xs font-semibold uppercase tracking-[0.18em] hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              View Project
            </Link>
          </div>
        </div>
      </section>

      {/* Verified Brokers */}
      <section className="py-24 bg-card border-y border-foreground/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row gap-16 items-start">
            <div className="md:w-1/3">
              <span className="text-accent text-xs font-semibold uppercase tracking-[0.2em]">Expert advice</span>
              <h2 className="font-display text-4xl md:text-5xl mt-3 mb-6 text-foreground">Verified Luxury Advisors</h2>
              <p className="text-sm text-muted-foreground leading-relaxed mb-8">
                Our network of specialized brokers understands the nuance of high-end real
                estate across the Doon Valley.
              </p>
              <Link
                to="/brokers"
                className="inline-block px-8 py-4 border border-foreground/30 text-xs font-semibold uppercase tracking-[0.18em] hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
              >
                Meet Our Experts
              </Link>
            </div>
            <div className="md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
              {brokers.slice(0, 2).map((b) => (
                <Link
                  key={b.slug}
                  to="/brokers"
                  className="flex items-center gap-5 p-6 bg-background border border-foreground/5 hover:border-accent/40 transition-colors"
                >
                  <img src={b.image} alt={b.name} loading="lazy" width={120} height={120} className="size-20 rounded-full object-cover shrink-0" />
                  <div>
                    <div className="font-display text-xl text-foreground">{b.name}</div>
                    <div className="text-[10px] uppercase tracking-widest text-accent font-bold mt-1">{b.specialty}</div>
                    <div className="text-xs text-muted-foreground mt-2">{b.experienceYears} yrs • ★ {b.rating}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 lg:px-12 max-w-5xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <figure key={i} className="bg-card p-8 border border-foreground/5">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, k) => (
                  <span key={k} className="text-accent text-xs">★</span>
                ))}
              </div>
              <blockquote className="font-display text-lg italic text-foreground mb-6 leading-snug">
                "{t.quote}"
              </blockquote>
              <figcaption className="text-xs uppercase tracking-widest text-muted-foreground">
                <span className="text-foreground font-semibold">{t.name}</span> · {t.role}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <FAQSection />

      <Footer />
    </div>
  );
}

function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-24 px-6 lg:px-12 max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <span className="text-accent text-xs font-semibold uppercase tracking-[0.2em]">Essential guidance</span>
        <h2 className="font-display text-4xl md:text-5xl mt-3 text-foreground">Frequently Asked</h2>
      </div>
      <div className="divide-y divide-foreground/10 border-y border-foreground/10">
        {faqs.map((f, i) => (
          <div key={i}>
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="flex w-full items-center justify-between text-left py-6 group"
              aria-expanded={open === i}
            >
              <span className="font-display text-xl text-foreground pr-4">{f.q}</span>
              <span className={`text-accent text-2xl transition-transform shrink-0 ${open === i ? "rotate-45" : ""}`}>+</span>
            </button>
            {open === i && (
              <p className="pb-6 text-sm text-muted-foreground leading-relaxed -mt-2">{f.a}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
