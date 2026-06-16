import { Link } from "@tanstack/react-router";
import type { Property } from "@/lib/data";

export function PropertyCard({ property }: { property: Property }) {
  return (
    <Link
      to="/property/$slug"
      params={{ slug: property.slug }}
      className="group block"
    >
      <div className="overflow-hidden mb-6 relative aspect-[4/5] bg-muted">
        <img
          src={property.image}
          alt={`${property.title} in ${property.locality}, Dehradun`}
          loading="lazy"
          width={1024}
          height={1280}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
        />
        {property.badge && (
          <div
            className={`absolute top-4 left-4 px-3 py-1 text-[10px] font-bold uppercase tracking-widest ${
              property.badge === "New Launch" || property.badge === "Trending"
                ? "bg-accent text-accent-foreground"
                : "bg-background/90 text-foreground backdrop-blur-sm"
            }`}
          >
            {property.badge}
          </div>
        )}
      </div>
      <h3 className="font-display text-2xl mb-1 text-foreground group-hover:text-primary transition-colors">
        {property.title}
      </h3>
      <p className="text-xs text-muted-foreground uppercase tracking-wide mb-4">
        {property.locality}, {property.city}
      </p>
      <div className="flex justify-between items-baseline">
        <span className="text-lg font-semibold text-primary">
          ₹{property.priceCr.toFixed(2)} Cr
        </span>
        <span className="text-[10px] font-semibold uppercase text-accent tracking-widest">
          {property.bhk} BHK • {property.areaSqft.toLocaleString()} SQFT
        </span>
      </div>
    </Link>
  );
}
