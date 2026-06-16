import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function AuthCard({ title, subtitle, children }: { title: string; subtitle?: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto grid max-w-7xl px-6 py-16 lg:px-12 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
          className="mx-auto w-full max-w-md"
        >
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent mb-3">Dehradun Property Hub</p>
          <h1 className="font-display text-4xl text-foreground mb-2">{title}</h1>
          {subtitle && <p className="text-sm text-muted-foreground mb-8">{subtitle}</p>}
          <div className="bg-card border border-foreground/5 p-8 shadow-card">{children}</div>
        </motion.div>
      </div>
    </div>
  );
}
