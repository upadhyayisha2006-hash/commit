import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { brokers } from "@/lib/data";

export const Route = createFileRoute("/brokers")({
  head: () => ({
    meta: [
      { title: "Verified Real Estate Brokers in Dehradun — Dehradun Property Hub" },
      { name: "description", content: "Connect with verified luxury real estate advisors in Dehradun. Specialists in villas, apartments, commercial, and investment properties across the Doon Valley." },
      { property: "og:title", content: "Verified Brokers — Dehradun Property Hub" },
      { property: "og:description", content: "Specialized luxury real estate advisors across the Doon Valley." },
      { property: "og:url", content: "/brokers" },
    ],
    links: [{ rel: "canonical", href: "/brokers" }],
  }),
  component: BrokersPage,
});

function BrokersPage() {
  return (
    <div className="bg-background min-h-screen">
      <Navbar />
      <header className="bg-card border-b border-foreground/5 py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <span className="text-accent text-xs font-semibold uppercase tracking-[0.2em]">Our Network</span>
          <h1 className="font-display text-4xl md:text-6xl mt-3 text-foreground max-w-2xl">
            Verified Luxury Advisors
          </h1>
          <p className="text-sm text-muted-foreground mt-4 max-w-xl">
            Every advisor is hand-selected, RERA-registered, and reviewed by recent clients.
          </p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {brokers.map((b) => <BrokerCard key={b.slug} broker={b} />)}
      </div>
      <Footer />
    </div>
  );
}

function BrokerCard({ broker: b }: { broker: typeof brokers[number] }) {
  const [showForm, setShowForm] = useState(false);
  const [sent, setSent] = useState(false);
  return (
    <article className="bg-card border border-foreground/5 p-8 flex flex-col">
      <div className="flex items-center gap-4 mb-6">
        <img src={b.image} alt={b.name} loading="lazy" width={120} height={120} className="size-20 rounded-full object-cover" />
        <div>
          <h2 className="font-display text-2xl text-foreground">{b.name}</h2>
          <p className="text-[10px] uppercase tracking-widest text-accent font-bold mt-1">{b.specialty}</p>
        </div>
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed mb-6">{b.bio}</p>
      <dl className="grid grid-cols-3 gap-2 mb-6 pt-4 border-t border-foreground/10 text-center">
        <div><dt className="text-[10px] uppercase tracking-widest text-muted-foreground">Years</dt><dd className="font-display text-xl text-foreground">{b.experienceYears}</dd></div>
        <div><dt className="text-[10px] uppercase tracking-widest text-muted-foreground">Rating</dt><dd className="font-display text-xl text-accent">★ {b.rating}</dd></div>
        <div><dt className="text-[10px] uppercase tracking-widest text-muted-foreground">Reviews</dt><dd className="font-display text-xl text-foreground">{b.reviews}</dd></div>
      </dl>
      <p className="text-xs uppercase tracking-widest text-muted-foreground mb-6">Focus: {b.locality}</p>

      {sent ? (
        <p className="text-center text-sm text-accent font-semibold py-3">✓ Request sent. {b.name.split(" ")[0]} will be in touch.</p>
      ) : showForm ? (
        <form
          onSubmit={(e) => { e.preventDefault(); setSent(true); }}
          className="space-y-3 mt-auto"
        >
          <input required type="text" placeholder="Your name" className="w-full bg-background border border-foreground/10 px-3 py-2.5 text-sm outline-none focus:border-accent" />
          <input required type="tel" placeholder="Phone" className="w-full bg-background border border-foreground/10 px-3 py-2.5 text-sm outline-none focus:border-accent" />
          <button className="w-full bg-primary text-primary-foreground py-3 text-xs font-semibold uppercase tracking-[0.18em] hover:bg-accent hover:text-accent-foreground transition-colors">
            Send Request
          </button>
        </form>
      ) : (
        <button
          onClick={() => setShowForm(true)}
          className="mt-auto w-full px-5 py-3 bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-[0.18em] hover:bg-accent hover:text-accent-foreground transition-colors"
        >
          Request Contact
        </button>
      )}
      <p className="text-[10px] text-muted-foreground text-center mt-3">
        Contact details shared upon advisor consent.
      </p>
    </article>
  );
}
