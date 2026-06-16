import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { PropertyCard } from "@/components/site/PropertyCard";
import { findProperty, properties } from "@/lib/data";

export const Route = createFileRoute("/property/$slug")({
  loader: ({ params }) => {
    const property = findProperty(params.slug);
    if (!property) throw notFound();
    return { property };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.property;
    if (!p) return { meta: [{ title: "Property — Dehradun Property Hub" }] };
    return {
      meta: [
        { title: `${p.title}, ${p.locality} — ${p.bhk} BHK ${p.type} in Dehradun` },
        { name: "description", content: `${p.title} in ${p.locality}, Dehradun. ${p.bhk} BHK ${p.type}, ${p.areaSqft} sqft, ₹${p.priceCr} Cr. ${p.description.slice(0, 100)}…` },
        { property: "og:title", content: `${p.title} — ${p.locality}, Dehradun` },
        { property: "og:description", content: `${p.bhk} BHK ${p.type} • ${p.areaSqft.toLocaleString()} sqft • ₹${p.priceCr} Cr` },
        { property: "og:type", content: "article" },
        { property: "og:image", content: p.image },
        { property: "og:url", content: `/property/${p.slug}` },
        { name: "twitter:image", content: p.image },
      ],
      links: [{ rel: "canonical", href: `/property/${p.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SingleFamilyResidence",
            name: p.title,
            description: p.description,
            address: {
              "@type": "PostalAddress",
              addressLocality: p.locality,
              addressRegion: "Uttarakhand",
              addressCountry: "IN",
            },
            numberOfRooms: p.bhk,
            numberOfBathroomsTotal: p.bathrooms,
            floorSize: { "@type": "QuantitativeValue", value: p.areaSqft, unitCode: "FTK" },
            offers: { "@type": "Offer", price: p.priceCr * 10000000, priceCurrency: "INR" },
          }),
        },
      ],
    };
  },
  component: PropertyDetailPage,
});

function PropertyDetailPage() {
  const { property: p } = Route.useLoaderData();
  const [activeImg, setActiveImg] = useState(0);
  const [emi, setEmi] = useState({ loan: p.priceCr * 80, rate: 8.5, years: 20 }); // loan in lakhs

  const monthlyEmi = (() => {
    const P = emi.loan * 100000;
    const r = emi.rate / 12 / 100;
    const n = emi.years * 12;
    const m = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return Math.round(m);
  })();

  const similar = properties.filter((x) => x.slug !== p.slug && x.locality === p.locality).slice(0, 3);
  const more = properties.filter((x) => x.slug !== p.slug).slice(0, 3);

  return (
    <div className="bg-background min-h-screen">
      <Navbar />

      <article className="max-w-7xl mx-auto px-6 lg:px-12 py-10">
        {/* Breadcrumb */}
        <nav className="text-xs uppercase tracking-widest text-muted-foreground mb-6 flex gap-2">
          <Link to="/" className="hover:text-accent">Home</Link><span>/</span>
          <Link to="/properties" className="hover:text-accent">Properties</Link><span>/</span>
          <span className="text-foreground">{p.title}</span>
        </nav>

        {/* Gallery */}
        <div className="grid md:grid-cols-[1fr_120px] gap-4 mb-10">
          <div className="aspect-[16/10] overflow-hidden bg-muted">
            <img src={p.gallery[activeImg]} alt={`${p.title} — view ${activeImg + 1}`} width={1280} height={800} className="w-full h-full object-cover" />
          </div>
          <div className="flex md:flex-col gap-3">
            {p.gallery.map((g: string, i: number) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                className={`overflow-hidden aspect-[4/3] md:aspect-square border-2 transition-all ${activeImg === i ? "border-accent" : "border-transparent opacity-70 hover:opacity-100"}`}
              >
                <img src={g} alt={`Thumbnail ${i + 1}`} loading="lazy" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-[1fr_360px] gap-12">
          <div>
            <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-foreground/10">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-accent font-bold mb-2">{p.locality}, {p.city}</p>
                <h1 className="font-display text-4xl md:text-5xl text-foreground">{p.title}</h1>
              </div>
              <div className="text-right">
                <p className="text-3xl font-semibold text-primary">₹{p.priceCr.toFixed(2)} Cr</p>
                <p className="text-xs uppercase tracking-widest text-muted-foreground mt-1">
                  ₹{Math.round((p.priceCr * 10000000) / p.areaSqft).toLocaleString()} / sqft
                </p>
              </div>
            </div>

            {/* Key specs */}
            <dl className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-b border-foreground/10">
              {[
                ["Configuration", `${p.bhk} BHK`],
                ["Area", `${p.areaSqft.toLocaleString()} sqft`],
                ["Bathrooms", String(p.bathrooms)],
                ["Parking", String(p.parking)],
                ["Furnished", p.furnished],
                ["Property Age", p.ageYears === 0 ? "New" : `${p.ageYears} yrs`],
                ["Type", p.type],
                ["Listing", p.listing],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">{k}</dt>
                  <dd className="text-sm font-semibold text-foreground">{v}</dd>
                </div>
              ))}
            </dl>

            {/* Description */}
            <section className="py-8 border-b border-foreground/10">
              <h2 className="font-display text-2xl text-foreground mb-4">About this residence</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">{p.description}</p>
            </section>

            {/* Amenities */}
            <section className="py-8 border-b border-foreground/10">
              <h2 className="font-display text-2xl text-foreground mb-6">Amenities</h2>
              <ul className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {p.amenities.map((a: string) => (
                  <li key={a} className="flex items-center gap-3 text-sm text-foreground">
                    <span className="w-1.5 h-1.5 bg-accent shrink-0" />{a}
                  </li>
                ))}
              </ul>
            </section>

            {/* Location */}
            <section className="py-8 border-b border-foreground/10">
              <h2 className="font-display text-2xl text-foreground mb-6">Location</h2>
              <div className="aspect-[16/9] bg-muted overflow-hidden">
                <iframe
                  title={`Map of ${p.title}`}
                  src={`https://www.openstreetmap.org/export/embed.html?bbox=${p.lng - 0.01},${p.lat - 0.01},${p.lng + 0.01},${p.lat + 0.01}&layer=mapnik&marker=${p.lat},${p.lng}`}
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </div>
              <p className="text-xs text-muted-foreground mt-3">
                {p.locality}, {p.city}, Uttarakhand · Coordinates {p.lat.toFixed(4)}, {p.lng.toFixed(4)}
              </p>
            </section>

            {/* EMI Calculator */}
            <section className="py-8">
              <h2 className="font-display text-2xl text-foreground mb-6">EMI Calculator</h2>
              <div className="bg-card p-6 border border-foreground/5 grid md:grid-cols-2 gap-8">
                <div className="space-y-5">
                  <Field label={`Loan Amount: ₹${emi.loan} L`}>
                    <input type="range" min={10} max={p.priceCr * 100} value={emi.loan} onChange={(e) => setEmi({ ...emi, loan: +e.target.value })} className="w-full accent-[var(--accent)]" />
                  </Field>
                  <Field label={`Interest Rate: ${emi.rate}%`}>
                    <input type="range" min={6} max={14} step={0.1} value={emi.rate} onChange={(e) => setEmi({ ...emi, rate: +e.target.value })} className="w-full accent-[var(--accent)]" />
                  </Field>
                  <Field label={`Tenure: ${emi.years} years`}>
                    <input type="range" min={5} max={30} value={emi.years} onChange={(e) => setEmi({ ...emi, years: +e.target.value })} className="w-full accent-[var(--accent)]" />
                  </Field>
                </div>
                <div className="flex flex-col items-center justify-center text-center bg-primary text-primary-foreground p-8">
                  <p className="text-xs uppercase tracking-[0.2em] text-accent font-bold mb-3">Monthly EMI</p>
                  <p className="font-display text-5xl">₹{monthlyEmi.toLocaleString("en-IN")}</p>
                  <p className="text-xs uppercase tracking-widest mt-3 opacity-70">Estimated · Indicative only</p>
                </div>
              </div>
            </section>
          </div>

          {/* Contact sidebar */}
          <aside className="lg:sticky lg:top-28 h-fit space-y-4">
            <div className="bg-card p-6 border border-foreground/5">
              <h3 className="font-display text-xl text-foreground mb-1">Interested?</h3>
              <p className="text-xs text-muted-foreground mb-5">
                Request a private viewing or callback. Our advisor responds within an hour.
              </p>
              <ContactForm propertyTitle={p.title} />
            </div>
            <button className="w-full px-5 py-3 border border-foreground/20 text-xs font-semibold uppercase tracking-[0.18em] hover:border-accent hover:text-accent transition-colors">
              ♡ Save Property
            </button>
            <button className="w-full px-5 py-3 border border-foreground/20 text-xs font-semibold uppercase tracking-[0.18em] hover:border-accent hover:text-accent transition-colors">
              Share
            </button>
          </aside>
        </div>

        {/* Similar */}
        <section className="mt-24">
          <h2 className="font-display text-3xl md:text-4xl text-foreground mb-10">
            {similar.length > 0 ? "Similar in " + p.locality : "You might also like"}
          </h2>
          <div className="grid md:grid-cols-3 gap-10">
            {(similar.length > 0 ? similar : more).map((x) => (
              <PropertyCard key={x.slug} property={x} />
            ))}
          </div>
        </section>
      </article>

      <Footer />
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-xs font-semibold text-foreground mb-2">{label}</div>
      {children}
    </div>
  );
}

function ContactForm({ propertyTitle }: { propertyTitle: string }) {
  const [sent, setSent] = useState(false);
  if (sent) {
    return (
      <div className="text-center py-6">
        <p className="text-accent text-3xl mb-2">✓</p>
        <p className="text-sm text-foreground font-semibold">Request received</p>
        <p className="text-xs text-muted-foreground mt-1">An advisor will reach out shortly.</p>
      </div>
    );
  }
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="space-y-3"
    >
      <input required type="text" placeholder="Full name" className="w-full bg-background border border-foreground/10 px-3 py-2.5 text-sm outline-none focus:border-accent" />
      <input required type="tel" placeholder="Phone" className="w-full bg-background border border-foreground/10 px-3 py-2.5 text-sm outline-none focus:border-accent" />
      <input required type="email" placeholder="Email" className="w-full bg-background border border-foreground/10 px-3 py-2.5 text-sm outline-none focus:border-accent" />
      <textarea rows={3} defaultValue={`I'd like more information about "${propertyTitle}".`} className="w-full bg-background border border-foreground/10 px-3 py-2.5 text-sm outline-none focus:border-accent resize-none" />
      <button type="submit" className="w-full bg-primary text-primary-foreground py-3 text-xs font-semibold uppercase tracking-[0.18em] hover:bg-accent hover:text-accent-foreground transition-colors">
        Request Callback
      </button>
    </form>
  );
}
