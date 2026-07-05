import { motion } from "framer-motion";
import { FAVORITES } from "../data/content.js";
import { SectionHeading } from "./SectionHeading.jsx";

/**
 * Minimalist favourite cards. Hover flips the card to the accent colour
 * and nudges the value up — small, physical, satisfying.
 */
export function Favorites() {
  return (
    <section id="favorites" className="container-edge py-24 md:py-36">
      <SectionHeading index="04 — Favorites" title="Off the clock." kicker="Personal" />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FAVORITES.map((f, i) => (
          <motion.div
            key={f.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
            data-cursor=""
            className="group flex min-h-[180px] flex-col justify-between border hairline p-6 transition-colors duration-300 hover:bg-acid hover:text-ink"
          >
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-smoke group-hover:text-ink/70">
              {f.label}
            </span>
            <span className="font-display text-3xl font-medium leading-tight tracking-crush transition-transform duration-300 group-hover:-translate-y-1 md:text-4xl">
              {f.value}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
