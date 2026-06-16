import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLink =
    "text-xs font-semibold uppercase tracking-[0.18em] text-foreground/70 hover:text-accent transition-colors";

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-foreground/5"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-12">
        <Link to="/" className="font-display text-2xl font-semibold italic tracking-tight text-primary">
          Dehradun <span className="text-accent">Property Hub</span>
        </Link>
        <div className="hidden md:flex items-center gap-10">
          <Link to="/properties" className={navLink} activeProps={{ className: "text-accent" }}>Buy</Link>
          <Link to="/properties" search={{ listing: "Rent" }} className={navLink}>Rent</Link>
          <Link to="/projects" className={navLink} activeProps={{ className: "text-accent" }}>Projects</Link>
          <Link to="/brokers" className={navLink} activeProps={{ className: "text-accent" }}>Brokers</Link>
        </div>
        <Link
          to="/properties"
          className="hidden md:inline-flex px-5 py-2.5 bg-primary text-primary-foreground text-[11px] font-semibold uppercase tracking-[0.18em] hover:bg-accent hover:text-accent-foreground transition-colors"
        >
          List Property
        </Link>
      </div>
    </nav>
  );
}
