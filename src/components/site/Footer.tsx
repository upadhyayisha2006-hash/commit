import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="bg-card pt-24 pb-12 border-t border-foreground/5 mt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid md:grid-cols-4 gap-12 mb-16">
        <div className="md:col-span-2 max-w-md">
          <div className="font-display text-2xl font-semibold italic tracking-tight text-primary mb-6">
            Dehradun <span className="text-accent">Property Hub</span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The finest collection of luxury properties in the Doon Valley. From mountain villas
            to heritage estates, find your perfect home in the hills.
          </p>
        </div>
        <div>
          <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-foreground mb-6">Explore</h4>
          <ul className="space-y-4 text-xs font-medium text-muted-foreground uppercase tracking-widest">
            <li><Link to="/properties" className="hover:text-accent transition-colors">Properties</Link></li>
            <li><Link to="/projects" className="hover:text-accent transition-colors">Projects</Link></li>
            <li><Link to="/brokers" className="hover:text-accent transition-colors">Brokers</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-foreground mb-6">Newsletter</h4>
          <p className="text-xs text-muted-foreground mb-4">
            Quarterly market intelligence on Doon Valley property.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex gap-2 border-b border-foreground/20 pb-2"
          >
            <label htmlFor="newsletter" className="sr-only">Email address</label>
            <input
              id="newsletter"
              type="email"
              required
              placeholder="your@email.com"
              className="bg-transparent outline-none text-xs w-full placeholder:text-muted-foreground"
            />
            <button className="text-accent text-[10px] font-bold uppercase tracking-widest">Join</button>
          </form>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-foreground/5">
        <p className="text-[10px] text-muted-foreground uppercase tracking-widest">
          © {new Date().getFullYear()} Dehradun Property Hub. Registered in Uttarakhand.
        </p>
        <p className="text-[10px] text-muted-foreground uppercase tracking-widest">
          Architecting Hill-Station Living.
        </p>
      </div>
    </footer>
  );
}
